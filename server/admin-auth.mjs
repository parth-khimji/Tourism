import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { sql, transaction } from './db.mjs';
import { getIdentity, requireTeamRole } from '../cursor/identity.js';

const scrypt = promisify(scryptCallback);
const COOKIE = 'safar_admin';
const MAX_AGE = 8 * 60 * 60;
const OWNER_SUBJECT = 'user:374624898';
const hash = value => createHash('sha256').update(value).digest('hex');

class AuthError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function cookie(request, token, maxAge = MAX_AGE) {
  const secure = Boolean(process.env.CURSOR_APP_ID?.trim()) || new URL(request.url).protocol === 'https:';
  return `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure ? '; Secure' : ''}`;
}

function tokenFrom(request) {
  const value = (request.headers.get('cookie') || '').split(';')
    .map(c => c.trim()).find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1);
  return value && /^[a-f0-9]{64}$/.test(value) ? value : null;
}

function json(body, status = 200, setCookie = null) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store' };
  if (setCookie) headers['Set-Cookie'] = setCookie;
  return new Response(JSON.stringify(body), { status, headers });
}

function published() {
  return Boolean(process.env.CURSOR_APP_ID?.trim() || process.env.VERCEL?.trim());
}

async function canSetup(request) {
  if (!published()) return true;
  const identity = await getIdentity(request);
  if (!identity.verified || identity.kind !== 'person' || identity.stage === 'preview') return false;
  return identity.sub === OWNER_SUBJECT || !(requireTeamRole(identity, ['admin']) instanceof Response);
}

export async function checkPreview(request) {
  if (!published()) return false;
  const identity = await getIdentity(request);
  return identity.verified && identity.stage === 'preview';
}

export async function getAdminSession(request) {
  const token = tokenFrom(request);
  if (!token) return null;
  const rows = await sql(
    `select a.username from admin_sessions s join admin_account a on a.id = s.admin_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hash(token)]
  );
  return rows[0] || null;
}

function checkWrite(request) {
  const site = request.headers.get('sec-fetch-site');
  if (site) {
    if (site !== 'same-origin' && site !== 'none') throw new AuthError(403, 'forbidden');
  } else {
    const origin = request.headers.get('origin');
    if (!origin || origin === 'null') throw new AuthError(403, 'forbidden');
  }
  if (request.headers.get('x-safar-request') !== '1') throw new AuthError(403, 'forbidden');
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    throw new AuthError(415, 'invalid_request');
  }
}

async function readBody(request) {
  if (Number(request.headers.get('content-length') || 0) > 4096) throw new AuthError(413, 'invalid_request');
  const chunks = [];
  let size = 0;
  if (request.body) {
    const reader = request.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        throw new AuthError(413, 'invalid_request');
      }
      chunks.push(Buffer.from(value));
    }
  }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new AuthError(400, 'invalid_request');
  }
}

async function createSession(tx, request) {
  const token = randomBytes(32).toString('hex');
  await tx('delete from admin_sessions where expires_at <= now()');
  const previous = tokenFrom(request);
  if (previous) await tx('delete from admin_sessions where token_hash = $1', [hash(previous)]);
  await tx("insert into admin_sessions (token_hash, admin_id, expires_at) values ($1, 1, now() + interval '8 hours')", [hash(token)]);
  return token;
}

export async function handleAdminAuth(request) {
  try {
    const pathname = new URL(request.url).pathname.replace(/\/+$/, '');
    if (await checkPreview(request)) return json({ error: 'preview_unavailable' }, 403);

    if (pathname === '/api/admin/session' && request.method === 'GET') {
      const session = await getAdminSession(request);
      if (session) return json({ authenticated: true, username: session.username });
      const accounts = await sql('select id from admin_account where id = 1');
      return json({
        authenticated: false,
        setupRequired: accounts.length === 0,
        canSetup: accounts.length === 0 ? await canSetup(request) : false
      });
    }

    if (!['/api/admin/setup', '/api/admin/login', '/api/admin/logout'].includes(pathname)) {
      return json({ error: 'not_found' }, 404);
    }
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
    checkWrite(request);
    const body = await readBody(request);

    if (pathname === '/api/admin/logout') {
      const token = tokenFrom(request);
      if (token) await sql('delete from admin_sessions where token_hash = $1', [hash(token)]);
      return json({ authenticated: false }, 200, cookie(request, '', 0));
    }

    const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (pathname === '/api/admin/setup') {
      if (!(await canSetup(request))) throw new AuthError(403, 'setup_forbidden');
      if (!/^[a-z0-9][a-z0-9._@-]{2,49}$/.test(username)) throw new AuthError(400, 'invalid_username');
      if (password.length < 10 || password.length > 128) throw new AuthError(400, 'invalid_password');
      const salt = randomBytes(16).toString('hex');
      const derived = (await scrypt(password, salt, 64)).toString('hex');
      const token = await transaction(async tx => {
        await tx('select pg_advisory_xact_lock(7272743)');
        const existing = await tx('select id from admin_account where id = 1');
        if (existing.length) throw new AuthError(409, 'already_setup');
        await tx('insert into admin_account (id, username, password_salt, password_hash) values (1, $1, $2, $3)', [username, salt, derived]);
        return createSession(tx, request);
      });
      return json({ authenticated: true, username }, 201, cookie(request, token));
    }

    if (!username || !password || username.length > 50 || password.length > 128) {
      throw new AuthError(401, 'invalid_credentials');
    }

    const allowed = await transaction(async tx => {
      await tx('select pg_advisory_xact_lock(7272743)');
      await tx("update admin_login_limits set attempts = 0, window_start = now() where id = 1 and window_start <= now() - interval '15 minutes'");
      const rows = await tx('select attempts from admin_login_limits where id = 1');
      if (Number(rows[0].attempts) >= 10) return false;
      await tx('update admin_login_limits set attempts = attempts + 1 where id = 1');
      return true;
    });
    if (!allowed) throw new AuthError(429, 'too_many_attempts');

    const accounts = await sql('select username, password_salt, password_hash from admin_account where id = 1');
    const account = accounts[0];
    const derived = await scrypt(password, account?.password_salt || '00000000000000000000000000000000', 64);
    const expected = account ? Buffer.from(account.password_hash, 'hex') : Buffer.alloc(64);
    const passwordMatches = timingSafeEqual(derived, expected);
    if (!account || !passwordMatches || username !== account.username) {
      throw new AuthError(401, 'invalid_credentials');
    }

    const token = await transaction(async tx => {
      await tx('select pg_advisory_xact_lock(7272743)');
      await tx('update admin_login_limits set attempts = 0, window_start = now() where id = 1');
      return createSession(tx, request);
    });
    return json({ authenticated: true, username: account.username }, 200, cookie(request, token));
  } catch (error) {
    if (error instanceof AuthError) return json({ error: error.code }, error.status);
    console.error('Admin authentication error:', error?.code || error?.name || 'unknown');
    return json({ error: 'server_error' }, 500);
  }
}
