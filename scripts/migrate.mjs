// Legt die Tabellen an. Ohne DATABASE_URL (z. B. lokal) passiert nichts.
import { readFile } from 'node:fs/promises';
import pg from 'pg';

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.log('migrate: keine DATABASE_URL, übersprungen');
} else {
  const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 15000 });
  await client.connect();
  try {
    // Die Sperre verhindert, dass zwei gleichzeitige Builds sich stören.
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(727401)');
    await client.query(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'));
    await client.query('COMMIT');
    console.log('migrate: Tabellen sind aktuell');
  } finally {
    await client.end();
  }
}
