import 'server-only';
import { getViewer } from './auth';
import { db } from './db';

export type Status = 'pending' | 'approved' | 'rejected';

export type Betrieb = {
  userId: string;
  email: string;
  firma: string;
  ansprechpartner: string;
  telefon: string;
  gewerk: string;
  region: string;
  status: Status;
  termsVersion: string;
  termsAcceptedAt: Date;
};

export type BetriebInput = Pick<Betrieb, 'firma' | 'ansprechpartner' | 'telefon' | 'gewerk' | 'region' | 'termsVersion'>;

const columns = `user_id AS "userId", email, firma, ansprechpartner, telefon, gewerk, region, status,
  terms_version AS "termsVersion", terms_accepted_at AS "termsAcceptedAt"`;

/** Betrieb des angemeldeten Nutzers. */
export async function getOwnBetrieb(): Promise<Betrieb | null> {
  const viewer = await getViewer();
  if (!viewer?.emailVerified) return null;
  const { rows } = await db().query(`SELECT ${columns} FROM handwerker WHERE user_id = $1`, [viewer.id]);
  return rows[0] ?? null;
}

/**
 * Speichert die Registrierung immer als "pending". Status, Nutzer und E-Mail kommen nie aus dem Formular,
 * und eine zweite Registrierung ändert nichts an einer bestehenden.
 */
export async function createOwnBetrieb(input: BetriebInput) {
  const viewer = await getViewer();
  if (!viewer?.emailVerified) throw new Error('Unauthorized');
  await db().query(
    `INSERT INTO handwerker (user_id, email, firma, ansprechpartner, telefon, gewerk, region, terms_version)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (user_id) DO NOTHING`,
    [viewer.id, viewer.email, input.firma, input.ansprechpartner, input.telefon, input.gewerk, input.region, input.termsVersion],
  );
}

async function requireAdmin() {
  const viewer = await getViewer();
  if (!viewer?.isAdmin) throw new Error('Forbidden');
  return viewer;
}

export async function listBetriebe(): Promise<Betrieb[]> {
  await requireAdmin();
  const { rows } = await db().query(
    `SELECT ${columns} FROM handwerker ORDER BY (status = 'pending') DESC, created_at DESC LIMIT 500`,
  );
  return rows;
}

export async function decideBetrieb(userId: string, status: 'approved' | 'rejected') {
  const admin = await requireAdmin();
  await db().query('UPDATE handwerker SET status = $2, decided_at = now(), decided_by = $3 WHERE user_id = $1', [
    userId,
    status,
    admin.email,
  ]);
}
