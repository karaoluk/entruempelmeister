import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getViewer } from '../../../lib/auth';
import Shell from '../Shell';
import { VerifyForm } from '../forms';
import { PENDING_EMAIL_COOKIE } from '../pending-email';

export const metadata: Metadata = { title: 'E-Mail bestätigen | Bayern-Rümpelprofis' };

export default async function Page() {
  const viewer = await getViewer();
  if (viewer?.emailVerified) redirect('/handwerker');
  const email = viewer?.email ?? (await cookies()).get(PENDING_EMAIL_COOKIE)?.value;
  if (!email) redirect('/handwerker/anmelden');
  return (
    <Shell
      title="E-Mail bestätigen"
      intro={<>Wir schicken einen Code an <strong className="break-all text-white">{email}</strong>. Er gilt nur wenige Minuten.</>}
      loggedIn={viewer?.email}
    >
      <VerifyForm />
    </Shell>
  );
}
