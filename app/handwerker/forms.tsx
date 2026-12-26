'use client';

import Link from 'next/link';
import React, { useActionState } from 'react';
import { HandwerkerConsent } from '../components/ConsentFields';
import { login, register, requestReset, resendCode, resetPassword, submitBetrieb, verifyEmail, type FormState } from './actions';

const inputClass =
  'w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20';
const buttonClass =
  'w-full cursor-pointer rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-wait disabled:opacity-60';
const linkClass = 'text-emerald-400 underline hover:text-emerald-300';

type FieldProps = { name: string; label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>;

function Field({ name, label, hint, ...props }: FieldProps) {
  const id = React.useId();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-200">{label} *</label>
      <input id={id} name={name} required aria-describedby={hint ? `${id}-hint` : undefined} className={inputClass} {...props} />
      {hint ? <p id={`${id}-hint`} className="text-xs text-slate-400">{hint}</p> : null}
    </div>
  );
}

function Message({ state }: { state: FormState }) {
  return (
    <div aria-live="polite">
      {state.error ? <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">{state.error}</p> : null}
      {state.notice ? <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">{state.notice}</p> : null}
    </div>
  );
}

const newPassword = { type: 'password', autoComplete: 'new-password', minLength: 10, maxLength: 128, hint: 'Mindestens 10 Zeichen.' };
const code = { inputMode: 'numeric' as const, autoComplete: 'one-time-code', maxLength: 10 };

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, {});
  return (
    <form action={action} className="space-y-5">
      <Field name="name" label="Vor- und Nachname" autoComplete="name" maxLength={100} defaultValue={state.values?.name} />
      <Field name="email" label="E-Mail-Adresse" type="email" autoComplete="email" defaultValue={state.values?.email} />
      <Field name="password" label="Passwort" {...newPassword} />
      <Message state={state} />
      <button disabled={pending} className={buttonClass}>{pending ? 'Bitte warten …' : 'Weiter'}</button>
      <p className="text-sm text-slate-400">
        Hinweise zu Ihren Daten stehen in der <Link href="/datenschutz" className={linkClass}>Datenschutzerklärung</Link>. Schon registriert?{' '}
        <Link href="/handwerker/anmelden" className={linkClass}>Anmelden</Link>
      </p>
    </form>
  );
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="space-y-5">
      <Field name="email" label="E-Mail-Adresse" type="email" autoComplete="email" defaultValue={state.values?.email} />
      <Field name="password" label="Passwort" type="password" autoComplete="current-password" />
      <Message state={state} />
      <button disabled={pending} className={buttonClass}>{pending ? 'Bitte warten …' : 'Anmelden'}</button>
      <p className="flex flex-wrap justify-between gap-3 text-sm">
        <Link href="/handwerker/registrieren" className={linkClass}>Neu registrieren</Link>
        <Link href="/handwerker/passwort" className={linkClass}>Passwort vergessen?</Link>
      </p>
    </form>
  );
}

export function VerifyForm() {
  const [state, action, pending] = useActionState(verifyEmail, {});
  const [resend, resendAction, resending] = useActionState(resendCode, {});
  return (
    <div className="space-y-5">
      <form action={action} className="space-y-5">
        <Field name="code" label="Code aus der E-Mail" {...code} />
        <Message state={state} />
        <button disabled={pending} className={buttonClass}>{pending ? 'Bitte warten …' : 'E-Mail bestätigen'}</button>
      </form>
      <form action={resendAction} className="space-y-3">
        <Message state={resend} />
        <button disabled={resending} className={`cursor-pointer text-sm ${linkClass}`}>Neuen Code senden</button>
      </form>
      <p className="text-sm text-slate-400">
        Kein Code angekommen? Sehen Sie bitte auch im Spam-Ordner nach. Falls Sie schon ein Konto haben,{' '}
        <Link href="/handwerker/anmelden" className={linkClass}>melden Sie sich an</Link>.
      </p>
    </div>
  );
}

export function PasswordForm() {
  const [request, requestAction, requesting] = useActionState(requestReset, {});
  const [state, action, pending] = useActionState(resetPassword, {});
  if (!request.notice) {
    return (
      <form action={requestAction} className="space-y-5">
        <Field name="email" label="E-Mail-Adresse" type="email" autoComplete="email" defaultValue={request.values?.email} />
        <Message state={request} />
        <button disabled={requesting} className={buttonClass}>{requesting ? 'Bitte warten …' : 'Code anfordern'}</button>
      </form>
    );
  }
  return (
    <form action={action} className="space-y-5">
      <Message state={state.error ? state : request} />
      <input type="hidden" name="email" value={request.values?.email ?? ''} />
      <Field name="code" label="Code aus der E-Mail" {...code} />
      <Field name="password" label="Neues Passwort" {...newPassword} />
      <button disabled={pending} className={buttonClass}>{pending ? 'Bitte warten …' : 'Passwort ändern'}</button>
    </form>
  );
}

export function BetriebForm({ name }: { name: string }) {
  const [state, action, pending] = useActionState(submitBetrieb, {});
  const v = state.values;
  return (
    <form action={action} className="space-y-5">
      <Field name="firma" label="Firmenname" autoComplete="organization" maxLength={150} defaultValue={v?.firma} />
      <Field name="ansprechpartner" label="Ansprechpartner" autoComplete="name" maxLength={100} defaultValue={v?.ansprechpartner ?? name} />
      <Field name="telefon" label="Telefonnummer" type="tel" autoComplete="tel" maxLength={40} defaultValue={v?.telefon} />
      <Field name="gewerk" label="Gewerk" placeholder="z. B. Maler, Bodenleger, Entrümpelung" maxLength={100} defaultValue={v?.gewerk} />
      <Field name="region" label="Einsatzgebiet" placeholder="z. B. München und 40 km Umkreis" maxLength={200} defaultValue={v?.region} />
      <HandwerkerConsent />
      <Message state={state} />
      <button disabled={pending} className={buttonClass}>{pending ? 'Bitte warten …' : 'Zur Prüfung absenden'}</button>
    </form>
  );
}
