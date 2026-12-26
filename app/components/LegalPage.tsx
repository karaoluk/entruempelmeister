import React from 'react';
import Header from './Header';

export function Paragraph({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

export default function LegalPage({ title, stand, children }: { title: string; stand: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <div className="py-6">
          <h1 className="text-center text-2xl sm:text-3xl font-bold mb-8 text-emerald-400 hyphens-auto">{title}</h1>
          <div className="max-w-3xl mx-auto space-y-10 text-slate-300 leading-7">
            {children}
            <p className="text-sm text-slate-400">Stand: {stand}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
