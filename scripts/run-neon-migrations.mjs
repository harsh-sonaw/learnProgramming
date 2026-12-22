import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { config } from 'dotenv';
import { neon } from '@neondatabase/serverless';

config({ path: '.env.local' });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not configured in .env.local or the process environment.');
}

const migrationPath = resolve('database/migrations/001_app_data.sql');
const migration = await readFile(migrationPath, 'utf8');
const sql = neon(connectionString);
const statements = migration
  .split(';')
  .map(statement => statement.trim())
  .filter(Boolean);

for (const statement of statements) {
  await sql.query(statement);
}

console.info('Neon migration 001_app_data completed.');
