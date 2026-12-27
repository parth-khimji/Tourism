import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleApi } from './server/api.mjs';
import { sql, closeDatabase } from './server/db.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const pages = new Set(['index.html', 'booking.html', 'bookings.html', 'booking-details.html', 'admin.html']);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 16384) {
          res.writeHead(413, { 'Content-Type': 'application/json', 'Connection': 'close' });
          res.end(JSON.stringify({ error: 'invalid_request' }));
          return;
        }
        chunks.push(chunk);
      }
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (value !== undefined) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
      }
      const options = { method: req.method, headers };
      if (!['GET', 'HEAD'].includes(req.method) && chunks.length) options.body = Buffer.concat(chunks);
      const response = await handleApi(new Request(url, options));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
      return;
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end();
      return;
    }

    let pathname;
    try { pathname = decodeURIComponent(url.pathname); }
    catch {
      res.writeHead(400);
      res.end();
      return;
    }
    const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
    const segments = relative.split('/');
    const allowed = pages.has(relative) || (
      segments[0] === 'assets' && segments.length >= 2 &&
      segments.every(s => s && !s.startsWith('.') && !s.includes('\\') && !s.includes('\0'))
    );
    const ext = path.extname(relative).toLowerCase();
    if (!allowed || !types[ext]) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    try {
      const file = await realpath(path.join(root, relative));
      const expected = path.join(await realpath(root), relative);
      if (file !== expected || !(await stat(file)).isFile()) throw new Error('Not found');
      const content = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[ext], 'Cache-Control': 'no-cache', 'Content-Length': content.length });
      res.end(req.method === 'HEAD' ? undefined : content);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  } catch (error) {
    console.error('Server error:', error?.code || error?.name || 'unknown');
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Server error');
  }
});

await sql('select 1');
const port = Number(process.env.PORT || 8000);
server.listen(port, '0.0.0.0', () => console.log(`Safar is running on http://localhost:${port}`));

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(async () => {
      await closeDatabase();
      process.exit(0);
    });
  });
}
