import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import pg from 'pg';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const databaseUrl = process.env.DATABASE_URL?.trim() ?? '';
const published = (process.env.CURSOR_APP_ID?.trim() ?? '') !== '';
const cache = globalThis;

async function startLocal() {
  const dir = process.env.SAFAR_DB_DIR || path.join(root, '.pglite');
  const db = new PGlite(dir === 'memory' ? undefined : dir);
  try {
    await db.exec('create table if not exists schema_migrations (name text primary key)');
    const done = new Set((await db.query('select name from schema_migrations')).rows.map(r => r.name));
    const files = (await readdir(path.join(root, 'migrations'))).filter(f => f.endsWith('.sql')).sort();
    for (const file of files.filter(f => !done.has(f))) {
      const migration = await readFile(path.join(root, 'migrations', file), 'utf8');
      await db.transaction(async tx => {
        await tx.exec(migration);
        await tx.query('insert into schema_migrations (name) values ($1)', [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}

async function connection() {
  if (databaseUrl) {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return cache.dbPool;
  }
  const building = process.env.npm_lifecycle_event === 'build' || process.env.NEXT_PHASE === 'phase-production-build';
  if (published && !building) {
    throw new Error('DATABASE_URL is not set: declare the database in cursor-app.json and publish again');
  }
  cache.dbLocal ??= startLocal().catch(error => {
    cache.dbLocal = undefined;
    throw error;
  });
  return cache.dbLocal;
}

export async function sql(text, params = []) {
  return (await (await connection()).query(text, params)).rows;
}

export async function transaction(fn) {
  const db = await connection();
  if (databaseUrl) {
    const client = await db.connect();
    try {
      await client.query('begin');
      const result = await fn(async (text, params = []) => (await client.query(text, params)).rows);
      await client.query('commit');
      return result;
    } catch (error) {
      await client.query('rollback').catch(() => undefined);
      throw error;
    } finally {
      client.release();
    }
  }
  return db.transaction(tx => fn(async (text, params = []) => (await tx.query(text, params)).rows));
}

export async function closeDatabase() {
  if (cache.dbPool) await cache.dbPool.end();
  if (cache.dbLocal) await (await cache.dbLocal).close();
}
