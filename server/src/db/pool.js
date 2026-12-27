import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import pg from 'pg';
import { PGlite } from '@electric-sql/pglite';
import { env } from '../config/env.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PGDATA_DIR = path.resolve(__dirname, '../../.pgdata');

let pgPool = null;
let pglite = null;
let readyPromise = null;

async function ensureEmbedded() {
  if (!pglite) {
    await fs.mkdir(PGDATA_DIR, { recursive: true });
    pglite = new PGlite(PGDATA_DIR);
    await pglite.waitReady;
  }
  return pglite;
}

function ensureExternal() {
  if (!pgPool) {
    const { Pool } = pg;
    pgPool = new Pool({
      connectionString: env.databaseUrl,
      ssl: env.databaseSsl ? { rejectUnauthorized: false } : false,
      max: 15,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 4000,
    });
  }
  return pgPool;
}

export async function query(text, params = []) {
  if (env.dbMode === 'external' && env.databaseUrl) {
    return ensureExternal().query(text, params);
  }
  const db = await ensureEmbedded();
  return db.query(text, params);
}

export async function exec(sql) {
  if (env.dbMode === 'external' && env.databaseUrl) {
    return ensureExternal().query(sql);
  }
  const db = await ensureEmbedded();
  return db.exec(sql);
}

export async function checkDatabaseHealth() {
  try {
    await query('SELECT 1 AS ok');
    return {
      connected: true,
      mode: env.dbMode === 'external' && env.databaseUrl ? 'external-postgresql' : 'embedded-postgresql (PGlite)',
      dataDir: env.dbMode === 'external' && env.databaseUrl ? undefined : PGDATA_DIR,
    };
  } catch (err) {
    return { connected: false, mode: env.dbMode, error: err.message };
  }
}

export async function closeDb() {
  if (pgPool) {
    await pgPool.end();
    pgPool = null;
  }
  if (pglite) {
    await pglite.close();
    pglite = null;
  }
}

/**
 * Ensures schema is applied and base seed data exists on server startup.
 */
export async function bootstrapDatabase(seedFn) {
  if (readyPromise) return readyPromise;
  readyPromise = (async () => {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const sql = await fs.readFile(schemaPath, 'utf-8');
    await exec(sql);
    const countRes = await query('SELECT COUNT(*)::int AS total FROM service_categories');
    if (countRes.rows[0].total === 0 && typeof seedFn === 'function') {
      await seedFn();
    }
  })();
  return readyPromise;
}
