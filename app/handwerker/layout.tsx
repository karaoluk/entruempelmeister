import type { Metadata } from 'next';
import React from 'react';
import { isConfigured } from '../../lib/auth';
import Shell from './Shell';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Handwerkerbereich | Bayern-Rümpelprofis',
  description: 'Registrierung und Anmeldung für Handwerksbetriebe bei Bayern-Rümpelprofis.',
  robots: { index: false },
};

export default function HandwerkerLayout({ children }: { children: React.ReactNode }) {
  if (isConfigured()) return children;
  return (
    <Shell title="Handwerkerbereich">
      <p className="leading-7 text-slate-300">
        Der Handwerkerbereich ist noch nicht freigeschaltet. Wenn Sie mit uns zusammenarbeiten möchten, rufen Sie uns bitte an:{' '}
        <a href="tel:+491639603781" className="text-emerald-400 underline">+49 163 9603781</a>
      </p>
    </Shell>
  );
}
