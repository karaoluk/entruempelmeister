import 'server-only';
import { Pool } from 'pg';

let pool: Pool | undefined;

export function db() {
  if (!pool) {
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 10_000, idleTimeoutMillis: 10_000 });
    // Neon trennt ruhende Verbindungen; ohne Listener würde das den Prozess beenden.
    pool.on('error', (error) => console.error('[db]', error.message));
  }
  return pool;
}
