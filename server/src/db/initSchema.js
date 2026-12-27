import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { exec, closeDb } from './pool.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function init() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const sql = await fs.readFile(schemaPath, 'utf-8');
  console.log('Applying Vedantara PostgreSQL schema...');
  await exec(sql);
  console.log('Schema applied successfully.');
  await closeDb();
  process.exit(0);
}

init().catch((err) => {
  console.error('Failed to apply schema:', err.message);
  process.exit(1);
});
