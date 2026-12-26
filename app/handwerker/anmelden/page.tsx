import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getViewer } from '../../../lib/auth';
import Shell, { Notice } from '../Shell';
import { LoginForm } from '../forms';

export const metadata: Metadata = { title: 'Handwerker-Login | Bayern-Rümpelprofis' };

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (await getViewer()) redirect('/handwerker');
  const { bestaetigt, passwort } = await searchParams;
  return (
    <Shell title="Handwerker-Login">
      {bestaetigt ? <Notice>Ihre E-Mail-Adresse ist bestätigt. Bitte melden Sie sich jetzt an.</Notice> : null}
      {passwort ? <Notice>Ihr Passwort ist geändert. Bitte melden Sie sich an.</Notice> : null}
      <LoginForm />
    </Shell>
  );
}
