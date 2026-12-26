'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { TERMS_VERSION } from '../components/ConsentFields';
import { auth, getViewer, isConfigured } from '../../lib/auth';
import { createOwnBetrieb } from '../../lib/handwerker';
import { allowed } from '../../lib/throttle';
import { PENDING_EMAIL_COOKIE } from './pending-email';

export type FormState = { error?: string; notice?: string; values?: Record<string, string> };

const UNAVAILABLE = 'Der Handwerkerbereich ist gerade nicht erreichbar. Bitte versuchen Sie es später noch einmal.';
const TOO_MANY = 'Zu viele Versuche. Bitte warten Sie 15 Minuten.';
const WRONG_CODE = 'Der Code ist falsch oder abgelaufen. Fordern Sie bitte einen neuen an.';
const MIN_PASSWORD = 10;

const text = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === 'string' ? value.trim() : '';
};
const emailOf = (data: FormData) => text(data, 'email').toLowerCase();
const isEmail = (value: string) => value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const passwordOf = (data: FormData) => {
  const value = data.get('password');
  return typeof value === 'string' ? value : '';
};

type AuthError = { code?: string; status?: number; message?: string } | null;

/** Nur Code und Status ins Protokoll, keine Personendaten. */
function log(step: string, error: AuthError) {
  console.error(`[handwerker] ${step}:`, error?.status, error?.code, isSetupProblem(error) ? 'Domain ist in Neon Auth nicht freigegeben' : '');
}

const isSetupProblem = (error: AuthError) => /origin/i.test(error?.message ?? '');

/** Meldung für Fehler, die nichts mit der Eingabe zu tun haben. Die Codes stehen in @neon/auth (AuthErrorCode). */
function serverProblem(step: string, error: NonNullable<AuthError>) {
  if (error.status === 429) return TOO_MANY;
  if ((error.status ?? 500) < 500 && !isSetupProblem(error)) return null;
  log(step, error);
  return UNAVAILABLE;
}

async function rememberEmail(email: string) {
  (await cookies()).set(PENDING_EMAIL_COOKIE, email, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/handwerker',
    maxAge: 3600,
  });
}

async function sendCode(email: string, type: 'email-verification' | 'forget-password') {
  const { error } = await auth().emailOtp.sendVerificationOtp({ email, type });
  if (error) log(`Code senden (${type})`, error);
  return !error;
}

export async function register(_: FormState, data: FormData): Promise<FormState> {
  const email = emailOf(data);
  const name = text(data, 'name');
  const password = passwordOf(data);
  const values = { email, name };
  if (!isConfigured()) return { error: UNAVAILABLE, values };
  if (!name || name.length > 100) return { error: 'Bitte geben Sie Ihren Namen an.', values };
  if (!isEmail(email)) return { error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.', values };
  if (password.length < MIN_PASSWORD || password.length > 128)
    return { error: `Das Passwort muss mindestens ${MIN_PASSWORD} Zeichen lang sein.`, values };

  try {
    if (!(await allowed('register', email, 5))) return { error: TOO_MANY, values };
    const { data: result, error } = await auth().signUp.email({ email, name, password });
    // Ob es die Adresse schon gibt, verraten wir nicht. Die nächste Seite nennt für diesen Fall die Anmeldung.
    const exists = error?.code === 'user_already_exists' || /already exists/i.test(error?.message ?? '');
    if (error && !exists) {
      if (error.code === 'weak_password') return { error: 'Bitte wählen Sie ein stärkeres Passwort.', values };
      const problem = serverProblem('Registrierung', error);
      if (!problem) log('Registrierung', error);
      return { error: problem ?? UNAVAILABLE, values };
    }
    // Verlangt der Auth-Server die Bestätigung, schickt er den Code selbst. Sonst gibt es schon eine Sitzung.
    if (result?.token) await sendCode(email, 'email-verification');
    await rememberEmail(email);
  } catch (error) {
    console.error('[handwerker] Registrierung:', error);
    return { error: UNAVAILABLE, values };
  }
  redirect('/handwerker/bestaetigen');
}

export async function login(_: FormState, data: FormData): Promise<FormState> {
  const email = emailOf(data);
  const password = passwordOf(data);
  const values = { email };
  if (!isConfigured()) return { error: UNAVAILABLE, values };
  if (!isEmail(email) || !password) return { error: 'Bitte geben Sie E-Mail-Adresse und Passwort an.', values };

  let next = '/handwerker';
  try {
    if (!(await allowed('login', email, 10))) return { error: TOO_MANY, values };
    const { error } = await auth().signIn.email({ email, password });
    if (error?.code === 'email_not_confirmed') {
      await sendCode(email, 'email-verification');
      await rememberEmail(email);
      next = '/handwerker/bestaetigen';
    } else if (error) {
      return { error: serverProblem('Anmeldung', error) ?? 'E-Mail-Adresse oder Passwort ist falsch.', values };
    }
  } catch (error) {
    console.error('[handwerker] Anmeldung:', error);
    return { error: UNAVAILABLE, values };
  }
  redirect(next);
}

/** E-Mail, die gerade bestätigt wird: aus der Sitzung oder aus dem Cookie der Registrierung. */
async function pendingEmail() {
  return (await getViewer())?.email ?? (await cookies()).get(PENDING_EMAIL_COOKIE)?.value;
}

export async function verifyEmail(_: FormState, data: FormData): Promise<FormState> {
  if (!isConfigured()) return { error: UNAVAILABLE };
  const otp = text(data, 'code').replace(/\s/g, '');
  try {
    const email = await pendingEmail();
    if (!email) return { error: 'Bitte melden Sie sich an, damit wir Ihnen einen neuen Code schicken können.' };
    if (!/^\d{4,8}$/.test(otp)) return { error: 'Bitte geben Sie den Code aus der E-Mail ein.' };
    if (!(await allowed('verify', email, 10))) return { error: TOO_MANY };
    const { error } = await auth().emailOtp.verifyEmail({ email, otp });
    if (error) return { error: serverProblem('Bestätigung', error) ?? WRONG_CODE };
    (await cookies()).delete({ name: PENDING_EMAIL_COOKIE, path: '/handwerker' });
  } catch (error) {
    console.error('[handwerker] Bestätigung:', error);
    return { error: UNAVAILABLE };
  }
  redirect('/handwerker?bestaetigt=1');
}

export async function resendCode(): Promise<FormState> {
  if (!isConfigured()) return { error: UNAVAILABLE };
  try {
    const email = await pendingEmail();
    if (!email) return { error: 'Bitte melden Sie sich an, damit wir Ihnen einen neuen Code schicken können.' };
    if (!(await allowed('send-code', email, 4))) return { error: TOO_MANY };
    if (!(await sendCode(email, 'email-verification'))) return { error: UNAVAILABLE };
    return { notice: 'Wir haben einen neuen Code angefordert. Nur der neueste Code gilt.' };
  } catch (error) {
    console.error('[handwerker] Code erneut senden:', error);
    return { error: UNAVAILABLE };
  }
}

export async function requestReset(_: FormState, data: FormData): Promise<FormState> {
  const email = emailOf(data);
  if (!isConfigured()) return { error: UNAVAILABLE, values: { email } };
  if (!isEmail(email)) return { error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.', values: { email } };
  try {
    if (!(await allowed('send-code', email, 4))) return { error: TOO_MANY, values: { email } };
    await sendCode(email, 'forget-password');
  } catch (error) {
    console.error('[handwerker] Passwort-Code:', error);
    return { error: UNAVAILABLE, values: { email } };
  }
  return { notice: 'Falls es ein Konto mit dieser Adresse gibt, kommt gleich ein Code per E-Mail.', values: { email } };
}

export async function resetPassword(_: FormState, data: FormData): Promise<FormState> {
  const email = emailOf(data);
  const otp = text(data, 'code').replace(/\s/g, '');
  const password = passwordOf(data);
  const values = { email };
  if (!isConfigured()) return { error: UNAVAILABLE, values };
  if (!isEmail(email) || !/^\d{4,8}$/.test(otp)) return { error: 'Bitte geben Sie den Code aus der E-Mail ein.', values };
  if (password.length < MIN_PASSWORD || password.length > 128)
    return { error: `Das Passwort muss mindestens ${MIN_PASSWORD} Zeichen lang sein.`, values };
  try {
    if (!(await allowed('verify', email, 10))) return { error: TOO_MANY, values };
    const { error } = await auth().emailOtp.resetPassword({ email, otp, password });
    if (error) return { error: serverProblem('Neues Passwort', error) ?? WRONG_CODE, values };
  } catch (error) {
    console.error('[handwerker] Neues Passwort:', error);
    return { error: UNAVAILABLE, values };
  }
  redirect('/handwerker/anmelden?passwort=1');
}

export async function submitBetrieb(_: FormState, data: FormData): Promise<FormState> {
  const viewer = await getViewer();
  if (!viewer?.emailVerified) redirect('/handwerker/anmelden');

  const limits = { firma: 150, ansprechpartner: 100, telefon: 40, gewerk: 100, region: 200 };
  const values = Object.fromEntries(Object.keys(limits).map((key) => [key, text(data, key)])) as Record<keyof typeof limits, string>;
  for (const [key, max] of Object.entries(limits)) {
    const value = values[key as keyof typeof limits];
    if (!value) return { error: 'Bitte füllen Sie alle Felder aus.', values };
    if (value.length > max) return { error: 'Eine Angabe ist zu lang.', values };
  }
  if ((values.telefon.match(/\d/g) ?? []).length < 6) return { error: 'Bitte geben Sie eine gültige Telefonnummer an.', values };
  if (data.get('handwerkerTerms') !== 'accepted')
    return { error: 'Ohne Zustimmung zu den Vermittlungsbedingungen und zur Provision ist keine Registrierung möglich.', values };
  if (data.get('termsVersion') !== TERMS_VERSION)
    return { error: 'Die Bedingungen wurden inzwischen geändert. Bitte laden Sie die Seite neu und lesen Sie die neue Fassung.', values };

  try {
    await createOwnBetrieb({ ...values, termsVersion: TERMS_VERSION });
  } catch (error) {
    console.error('[handwerker] Betrieb speichern:', error);
    return { error: UNAVAILABLE, values };
  }
  redirect('/handwerker');
}

export async function logout() {
  if (isConfigured()) {
    try {
      await auth().signOut({});
    } catch (error) {
      console.error('[handwerker] Abmeldung:', error);
    }
  }
  // Auch wenn der Auth-Server nicht antwortet, darf auf diesem Gerät keine Sitzung bleiben.
  const store = await cookies();
  for (const { name } of store.getAll())
    if (name.includes('neon-auth')) store.set(name, '', { path: '/', secure: true, httpOnly: true, maxAge: 0 });
  redirect('/handwerker/anmelden');
}
