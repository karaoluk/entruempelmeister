import 'server-only';
import { cache } from 'react';
import { createNeonAuth } from '@neon/auth/next/server';

let instance: ReturnType<typeof createNeonAuth> | undefined;

/** Fehlt eine Einstellung, zeigt der Handwerkerbereich einen Hinweis, und der Rest der Website läuft weiter. */
export function isConfigured() {
  return Boolean(
    process.env.DATABASE_URL &&
      process.env.NEON_AUTH_BASE_URL &&
      (process.env.NEON_AUTH_COOKIE_SECRET ?? '').length >= 32,
  );
}

export function auth() {
  instance ??= createNeonAuth({
    baseUrl: process.env.NEON_AUTH_BASE_URL!,
    cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
  });
  return instance;
}

export type Viewer = { id: string; email: string; name: string; emailVerified: boolean; isAdmin: boolean };

/**
 * Liest die Sitzung bei jeder Anfrage frisch beim Auth-Server, nicht aus dem Cookie-Zwischenspeicher.
 * Bei jedem Fehler gilt der Besucher als abgemeldet.
 */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  if (!isConfigured()) return null;
  try {
    // disableRefresh: Seiten dürfen keine Cookies setzen, nur Server Actions.
    const { data } = await auth().getSession({ query: { disableCookieCache: 'true', disableRefresh: 'true' } as never });
    const user = data?.user;
    if (!user?.id || !user.email) return null;
    const email = user.email.toLowerCase();
    const emailVerified = user.emailVerified === true;
    const admins = (process.env.ADMIN_EMAILS ?? '').toLowerCase().split(/[\s,;]+/).filter(Boolean);
    return { id: user.id, email, name: user.name ?? '', emailVerified, isAdmin: emailVerified && admins.includes(email) };
  } catch (error) {
    // Ist die Sitzung abgelaufen, will der Auth-Server ihr Cookie löschen. In einer Seite ist das nicht erlaubt.
    const message = error instanceof Error ? error.message : String(error);
    if (!message.startsWith('Cookies can only be modified')) console.error('[auth] Sitzung nicht lesbar:', message);
    return null;
  }
});
