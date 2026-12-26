import 'server-only';
import { createHmac } from 'node:crypto';
import { headers } from 'next/headers';
import { db } from './db';

async function hit(scope: string, value: string, max: number, minutes: number) {
  const key = createHmac('sha256', process.env.NEON_AUTH_COOKIE_SECRET!).update(`${scope}|${value}`).digest('hex');
  const { rows } = await db().query(
    `INSERT INTO login_throttle AS t (key, count, reset_at) VALUES ($1, 1, now() + make_interval(mins => $2))
     ON CONFLICT (key) DO UPDATE SET
       count = CASE WHEN t.reset_at < now() THEN 1 ELSE t.count + 1 END,
       reset_at = CASE WHEN t.reset_at < now() THEN excluded.reset_at ELSE t.reset_at END
     RETURNING count`,
    [key, minutes],
  );
  if (rows[0].count === 1) await db().query("DELETE FROM login_throttle WHERE reset_at < now() - interval '1 day'");
  return rows[0].count <= max;
}

/** true = erlaubt. Zählt pro E-Mail-Adresse und (großzügiger) pro IP-Adresse. */
export async function allowed(scope: string, email: string, max: number, minutes = 15) {
  const h = await headers();
  const ip = h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0].trim();
  const byEmail = await hit(scope, email, max, minutes);
  const byIp = ip ? await hit(`${scope}-ip`, ip, max * 4, minutes) : true;
  return byEmail && byIp;
}
