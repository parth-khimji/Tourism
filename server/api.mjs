import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { sql, transaction } from './db.mjs';
import { handleAdmin } from './admin.mjs';

const COOKIE = 'safar_session';
const MAX_AGE = 60 * 60 * 24 * 365;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

class HttpError extends Error {
  constructor(status, code, fields = undefined) {
    super(code);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

const hash = value => createHash('sha256').update(value).digest('hex');

export function omanToday() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Muscat', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const SELECT_BOOKING = `
  select b.id, b.reference, b.tour_id, b.customer_name, b.customer_email,
         to_char(b.travel_date, 'YYYY-MM-DD') as travel_date, b.guests, b.notes,
         b.unit_price_baisa, b.total_price_baisa, b.status, b.version,
         b.created_at, b.updated_at, b.cancelled_at,
         t.title_en, t.title_ar, t.region_id
  from bookings b join tours t on t.id = b.tour_id
`;

function present(row) {
  return {
    id: row.id,
    reference: row.reference,
    tour: row.tour_id,
    title: { en: row.title_en, ar: row.title_ar },
    region: row.region_id,
    name: row.customer_name,
    email: row.customer_email,
    date: row.travel_date,
    guests: Number(row.guests),
    notes: row.notes,
    unitPrice: Number(row.unit_price_baisa) / 1000,
    total: Number(row.total_price_baisa) / 1000,
    status: row.status,
    version: Number(row.version),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    cancelledAt: row.cancelled_at
  };
}

async function getSession(request, create = false) {
  const cookies = request.headers.get('cookie') || '';
  const token = cookies.split(';').map(c => c.trim()).find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1);
  if (token && /^[a-f0-9]{64}$/.test(token)) {
    const owner = hash(token);
    const rows = await sql('select token_hash from visitor_sessions where token_hash = $1 and expires_at > now()', [owner]);
    if (rows.length) return { owner };
  }
  if (!create) return { owner: null };

  const newToken = randomBytes(32).toString('hex');
  const owner = hash(newToken);
  await sql("insert into visitor_sessions (token_hash, expires_at) values ($1, now() + interval '365 days')", [owner]);
  const secure = Boolean(process.env.CURSOR_APP_ID?.trim()) || new URL(request.url).protocol === 'https:';
  return {
    owner,
    cookie: `${COOKIE}=${newToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${secure ? '; Secure' : ''}`
  };
}

function checkWrite(request) {
  const site = request.headers.get('sec-fetch-site');
  if (site) {
    if (site !== 'same-origin' && site !== 'none') throw new HttpError(403, 'forbidden');
  } else {
    const origin = request.headers.get('origin');
    if (!origin || origin === 'null') throw new HttpError(403, 'forbidden');
  }
  if (request.headers.get('x-safar-request') !== '1') throw new HttpError(403, 'forbidden');
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    throw new HttpError(415, 'invalid_request');
  }
}

async function readBody(request) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 16384) throw new HttpError(413, 'invalid_request');
  let text = '';
  if (request.body) {
    const reader = request.body.getReader();
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        throw new HttpError(413, 'invalid_request');
      }
      chunks.push(Buffer.from(value));
    }
    text = Buffer.concat(chunks).toString('utf8');
  }
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new HttpError(400, 'invalid_request');
  }
}

function validate(body) {
  const fields = {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
  if (typeof body.tour !== 'string' || !body.tour || body.tour.length > 100) fields.tour = 'errTour';
  if (name.length < 2 || name.length > 100 || name.includes('\0')) fields.name = 'errName';
  if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.includes('\0')) fields.email = 'errEmail';
  if (!validDate(body.date) || body.date < omanToday()) fields.date = 'errDate';
  if (!Number.isInteger(body.guests) || body.guests < 1 || body.guests > 12) fields.guests = 'errGuests';
  if ((body.notes !== undefined && typeof body.notes !== 'string') || notes.length > 500 || notes.includes('\0')) fields.notes = 'errNotes';
  if (body.consent !== true) fields.consent = 'errConsent';
  if (Object.keys(fields).length) throw new HttpError(400, 'validation', fields);
  return { tour: body.tour, name, email, date: body.date, guests: body.guests, notes };
}

async function lockWrites(tx) {
  await tx('select pg_advisory_xact_lock(7272742)');
}

async function owned(tx, id, owner) {
  if (!UUID.test(id) || !owner) throw new HttpError(404, 'not_found');
  const rows = await tx(SELECT_BOOKING + ' where b.id = $1 and b.owner_hash = $2', [id, owner]);
  if (!rows.length) throw new HttpError(404, 'not_found');
  return rows[0];
}

async function checkCapacity(tx, data, excludeId = null) {
  const rows = await tx('select * from tours where id = $1 and active = true', [data.tour]);
  if (!rows.length) throw new HttpError(400, 'validation', { tour: 'errTour' });
  const tour = rows[0];
  const used = await tx(
    `select coalesce(sum(guests), 0)::integer as used from bookings
     where tour_id = $1 and travel_date = $2 and status = 'saved'
     and ($3::uuid is null or id <> $3::uuid)`,
    [data.tour, data.date, excludeId]
  );
  if (Number(used[0].used) + data.guests > Number(tour.daily_capacity)) {
    throw new HttpError(409, 'capacity');
  }
  return tour;
}

async function route(request, session) {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '');
  const method = request.method;

  if (method === 'GET' && pathname === '/api/tours') {
    const rows = await sql('select id, region_id, title_en, title_ar, price_baisa, daily_capacity from tours where active = true order by id');
    return { body: { tours: rows.map(r => ({
      id: r.id, region: r.region_id, title: { en: r.title_en, ar: r.title_ar },
      price: Number(r.price_baisa) / 1000, capacity: Number(r.daily_capacity)
    })) } };
  }

  if (method === 'GET' && pathname === '/api/availability') {
    const tour = url.searchParams.get('tour');
    const date = url.searchParams.get('date');
    const exclude = url.searchParams.get('exclude');
    if (!tour || !validDate(date)) throw new HttpError(400, 'invalid_request');
    const rows = await sql('select daily_capacity from tours where id = $1 and active = true', [tour]);
    if (!rows.length) throw new HttpError(404, 'not_found');
    let excludeId = null;
    if (exclude && UUID.test(exclude) && session.owner) {
      const own = await sql('select id from bookings where id = $1 and owner_hash = $2', [exclude, session.owner]);
      if (own.length) excludeId = own[0].id;
    }
    const used = await sql(
      `select coalesce(sum(guests), 0)::integer as used from bookings
       where tour_id = $1 and travel_date = $2 and status = 'saved'
       and ($3::uuid is null or id <> $3::uuid)`,
      [tour, date, excludeId]
    );
    return { body: { capacity: Number(rows[0].daily_capacity), remaining: Math.max(0, Number(rows[0].daily_capacity) - Number(used[0].used)) } };
  }

  if (pathname === '/api/bookings' && method === 'GET') {
    const rows = session.owner
      ? await sql(SELECT_BOOKING + ' where b.owner_hash = $1 order by b.created_at desc, b.id', [session.owner])
      : [];
    return { body: { bookings: rows.map(present) } };
  }

  if (pathname === '/api/bookings' && method === 'POST') {
    const body = await readBody(request);
    const data = validate(body);
    if (typeof body.requestId !== 'string' || !UUID.test(body.requestId)) throw new HttpError(400, 'invalid_request');
    Object.assign(session, await getSession(request, true));
    return transaction(async tx => {
      await lockWrites(tx);
      const previous = await tx('select id from bookings where owner_hash = $1 and request_id = $2', [session.owner, body.requestId]);
      if (previous.length) {
        return { status: 200, body: { booking: present(await owned(tx, previous[0].id, session.owner)) } };
      }
      const count = await tx("select count(*)::integer as count from bookings where owner_hash = $1", [session.owner]);
      if (Number(count[0].count) >= 100) throw new HttpError(429, 'limit');
      const tour = await checkCapacity(tx, data);
      const id = randomUUID();
      const reference = 'SF-' + randomBytes(5).toString('hex').toUpperCase();
      await tx(
        `insert into bookings
         (id, reference, owner_hash, request_id, tour_id, customer_name, customer_email,
          travel_date, guests, notes, unit_price_baisa, total_price_baisa)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [id, reference, session.owner, body.requestId, data.tour, data.name, data.email,
          data.date, data.guests, data.notes, tour.price_baisa, tour.price_baisa * data.guests]
      );
      await tx("insert into booking_events (booking_id, event_type) values ($1, 'created')", [id]);
      return { status: 201, body: { booking: present(await owned(tx, id, session.owner)) } };
    });
  }

  const match = pathname.match(/^\/api\/bookings\/([^/]+)(\/cancel)?$/);
  if (match) {
    const [, id, cancel] = match;
    if (!session.owner) throw new HttpError(404, 'not_found');

    if (method === 'GET' && !cancel) {
      const row = await owned(sql, id, session.owner);
      const events = await sql('select event_type, created_at from booking_events where booking_id = $1 order by id', [id]);
      return { body: { booking: present(row), events: events.map(e => ({ type: e.event_type, createdAt: e.created_at })) } };
    }

    if (method === 'PUT' && !cancel) {
      const body = await readBody(request);
      const data = validate(body);
      return transaction(async tx => {
        await lockWrites(tx);
        const current = await owned(tx, id, session.owner);
        if (current.status !== 'saved' || current.travel_date < omanToday()) throw new HttpError(409, 'not_editable');
        if (body.version !== Number(current.version)) throw new HttpError(409, 'conflict');
        const tour = await checkCapacity(tx, data, id);
        const unit = current.tour_id === data.tour ? Number(current.unit_price_baisa) : Number(tour.price_baisa);
        await tx(
          `update bookings set tour_id=$1, customer_name=$2, customer_email=$3, travel_date=$4,
           guests=$5, notes=$6, unit_price_baisa=$7, total_price_baisa=$8,
           version=version+1, updated_at=now()
           where id=$9 and owner_hash=$10`,
          [data.tour, data.name, data.email, data.date, data.guests, data.notes, unit, unit * data.guests, id, session.owner]
        );
        await tx("insert into booking_events (booking_id, event_type) values ($1, 'updated')", [id]);
        return { body: { booking: present(await owned(tx, id, session.owner)) } };
      });
    }

    if (method === 'POST' && cancel) {
      const body = await readBody(request);
      return transaction(async tx => {
        await lockWrites(tx);
        const current = await owned(tx, id, session.owner);
        if (current.status === 'cancelled') return { body: { booking: present(current) } };
        if (current.travel_date < omanToday()) throw new HttpError(409, 'not_editable');
        if (body.version !== Number(current.version)) throw new HttpError(409, 'conflict');
        await tx(
          `update bookings set status='cancelled', cancelled_at=now(), updated_at=now(), version=version+1
           where id=$1 and owner_hash=$2`, [id, session.owner]
        );
        await tx("insert into booking_events (booking_id, event_type) values ($1, 'cancelled')", [id]);
        return { body: { booking: present(await owned(tx, id, session.owner)) } };
      });
    }
  }
  throw new HttpError(404, 'not_found');
}

export async function handleApi(request) {
  const pathname = new URL(request.url).pathname;
  if (pathname === '/api/admin' || pathname.startsWith('/api/admin/')) return handleAdmin(request);
  let session = { owner: null };
  try {
    if (!['GET', 'POST', 'PUT'].includes(request.method)) throw new HttpError(405, 'method_not_allowed');
    if (request.method !== 'GET') checkWrite(request);
    session = await getSession(request);
    const result = await route(request, session);
    const headers = new Headers({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store' });
    if (session.cookie) headers.set('Set-Cookie', session.cookie);
    return new Response(JSON.stringify(result.body), { status: result.status || 200, headers });
  } catch (error) {
    if (!(error instanceof HttpError)) console.error('Booking API error:', error?.code || error?.name || 'unknown');
    const status = error instanceof HttpError ? error.status : 500;
    return new Response(JSON.stringify({
      error: error instanceof HttpError ? error.code : 'server_error',
      ...(error instanceof HttpError && error.fields ? { fields: error.fields } : {})
    }), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store' }
    });
  }
}
