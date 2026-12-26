import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getViewer } from '../../../lib/auth';
import Shell from '../Shell';
import { RegisterForm } from '../forms';

export const metadata: Metadata = { title: 'Als Handwerksbetrieb registrieren | Bayern-Rümpelprofis' };

export default async function Page() {
  if (await getViewer()) redirect('/handwerker');
  return (
    <Shell
      title="Als Handwerksbetrieb registrieren"
      intro="Schritt 1: Konto anlegen und E-Mail bestätigen. Schritt 2: Angaben zum Betrieb. Danach prüfen wir Ihre Registrierung und schalten Sie frei."
    >
      <RegisterForm />
    </Shell>
  );
}
