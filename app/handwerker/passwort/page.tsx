import type { Metadata } from 'next';
import Shell from '../Shell';
import { PasswordForm } from '../forms';

export const metadata: Metadata = { title: 'Passwort vergessen | Bayern-Rümpelprofis' };

export default function Page() {
  return (
    <Shell title="Passwort vergessen" intro="Wir schicken Ihnen einen Code, mit dem Sie ein neues Passwort festlegen.">
      <PasswordForm />
    </Shell>
  );
}
