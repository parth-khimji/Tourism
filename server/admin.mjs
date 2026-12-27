import { sql } from './db.mjs';
import { checkPreview, getAdminSession, handleAdminAuth } from './admin-auth.mjs';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PAGE_SIZE = 20;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store' }
  });
}

class AdminError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function today() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Muscat', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

const SELECT = `
  select b.id, b.reference, b.tour_id, b.customer_name, b.customer_email,
         to_char(b.travel_date, 'YYYY-MM-DD') as travel_date, b.guests, b.notes,
         b.unit_price_baisa, b.total_price_baisa, b.status,
         b.created_at, b.updated_at, b.cancelled_at,
         t.title_en, t.title_ar, t.region_id, r.name_en as region_en, r.name_ar as region_ar
  from bookings b
  join tours t on t.id = b.tour_id
  join regions r on r.id = t.region_id
`;

function present(r) {
  return {
    id: r.id,
    reference: r.reference,
    tour: r.tour_id,
    title: { en: r.title_en, ar: r.title_ar },
    region: r.region_id,
    regionName: { en: r.region_en, ar: r.region_ar },
    name: r.customer_name,
    email: r.customer_email,
    date: r.travel_date,
    guests: Number(r.guests),
    notes: r.notes,
    unitPrice: Number(r.unit_price_baisa) / 1000,
    total: Number(r.total_price_baisa) / 1000,
    status: r.status === 'cancelled' ? 'cancelled' : r.travel_date < today() ? 'past' : 'saved',
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    cancelledAt: r.cancelled_at
  };
}

export async function handleAdmin(request) {
  try {
    const authPath = new URL(request.url).pathname.replace(/\/+$/, '');
    if (['/api/admin/session', '/api/admin/setup', '/api/admin/login', '/api/admin/logout'].includes(authPath)) {
      return handleAdminAuth(request);
    }
    if (await checkPreview(request)) return json({ error: 'preview_unavailable' }, 403);
    if (!(await getAdminSession(request))) return json({ error: 'unauthorized' }, 401);
    if (request.method !== 'GET') return json({ error: 'method_not_allowed' }, 405);

    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '');

    if (pathname === '/api/admin/bookings') {
      const q = url.searchParams;
      const values = [];
      const conditions = [];
      const param = value => {
        values.push(value);
        return '$' + values.length;
      };
      const search = (q.get('search') || '').trim();
      if (search.length > 200) throw new AdminError(400, 'invalid_request');
      if (search) {
        const escaped = search.replace(/[\\%_]/g, '\\$&');
        const p = param('%' + escaped + '%');
        conditions.push(`(b.reference ilike ${p} or b.customer_name ilike ${p} or b.customer_email ilike ${p}
          or t.title_en ilike ${p} or t.title_ar ilike ${p})`);
      }
      const status = q.get('status') || 'all';
      if (status === 'saved') conditions.push(`b.status = 'saved' and b.travel_date >= ${param(today())}`);
      else if (status === 'past') conditions.push(`b.status = 'saved' and b.travel_date < ${param(today())}`);
      else if (status === 'cancelled') conditions.push("b.status = 'cancelled'");
      else if (status !== 'all') throw new AdminError(400, 'invalid_request');

      for (const [key, column] of [['region', 't.region_id'], ['tour', 'b.tour_id']]) {
        const value = q.get(key);
        if (value) {
          if (value.length > 100) throw new AdminError(400, 'invalid_request');
          conditions.push(`${column} = ${param(value)}`);
        }
      }
      const from = q.get('from') || '';
      const to = q.get('to') || '';
      if ((from && !validDate(from)) || (to && !validDate(to)) || (from && to && from > to)) {
        throw new AdminError(400, 'invalid_dates');
      }
      if (from) conditions.push(`b.travel_date >= ${param(from)}`);
      if (to) conditions.push(`b.travel_date <= ${param(to)}`);

      const sorts = {
        newest: 'b.created_at desc, b.id',
        oldest: 'b.created_at asc, b.id',
        travel: 'b.travel_date asc, b.created_at desc, b.id',
        travelDesc: 'b.travel_date desc, b.created_at desc, b.id',
        total: 'b.total_price_baisa desc, b.id'
      };
      const sort = q.get('sort') || 'newest';
      if (!Object.hasOwn(sorts, sort)) throw new AdminError(400, 'invalid_request');
      const pageText = q.get('page') || '1';
      if (!/^\d{1,6}$/.test(pageText) || Number(pageText) < 1) throw new AdminError(400, 'invalid_request');

      const where = conditions.length ? ' where ' + conditions.join(' and ') : '';
      const counts = await sql(
        `select count(*)::integer as count from bookings b join tours t on t.id = b.tour_id${where}`,
        values
      );
      const total = Number(counts[0].count);
      const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      const page = Math.min(Number(pageText), pages);
      const rows = await sql(
        `${SELECT}${where} order by ${sorts[sort]} limit ${PAGE_SIZE} offset ${(page - 1) * PAGE_SIZE}`,
        values
      );
      const summary = (await sql(`
        select count(*)::integer as total,
          count(*) filter (where status = 'saved')::integer as saved,
          count(*) filter (where status = 'cancelled')::integer as cancelled,
          coalesce(sum(guests) filter (where status = 'saved'), 0)::integer as guests,
          coalesce(sum(total_price_baisa) filter (where status = 'saved'), 0)::bigint as value
        from bookings
      `))[0];
      const tours = await sql('select id, title_en, title_ar from tours order by title_en');
      const regions = await sql('select id, name_en, name_ar from regions order by id');
      return json({
        bookings: rows.map(present),
        total, page, pages,
        summary: {
          total: Number(summary.total),
          saved: Number(summary.saved),
          cancelled: Number(summary.cancelled),
          guests: Number(summary.guests),
          value: Number(summary.value) / 1000
        },
        tours: tours.map(t => ({ id: t.id, title: { en: t.title_en, ar: t.title_ar } })),
        regions: regions.map(r => ({ id: r.id, name: { en: r.name_en, ar: r.name_ar } }))
      });
    }

    const match = pathname.match(/^\/api\/admin\/bookings\/([^/]+)$/);
    if (match) {
      if (!UUID.test(match[1])) throw new AdminError(404, 'not_found');
      const rows = await sql(SELECT + ' where b.id = $1', [match[1]]);
      if (!rows.length) throw new AdminError(404, 'not_found');
      const events = await sql('select event_type, created_at from booking_events where booking_id = $1 order by id', [match[1]]);
      return json({
        booking: present(rows[0]),
        events: events.map(e => ({ type: e.event_type, createdAt: e.created_at }))
      });
    }
    throw new AdminError(404, 'not_found');
  } catch (error) {
    if (error instanceof AdminError) return json({ error: error.code }, error.status);
    console.error('Admin API error:', error?.code || error?.name || 'unknown');
    return json({ error: 'server_error' }, 500);
  }
}
