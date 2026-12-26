import React from 'react';
import Header from '../components/Header';
import { logout } from './actions';

export default function Shell({
  title,
  intro,
  wide,
  loggedIn,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  wide?: boolean;
  loggedIn?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className={`mx-auto px-6 py-12 ${wide ? 'max-w-5xl' : 'max-w-lg'}`}>
        <h1 className="text-2xl font-bold text-emerald-400 hyphens-auto sm:text-3xl">{title}</h1>
        {intro ? <div className="mt-4 leading-7 text-slate-300">{intro}</div> : null}
        <div className="mt-8">{children}</div>
        {loggedIn ? (
          <form action={logout} className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400">
            <span className="break-all">Angemeldet als {loggedIn}</span>
            <button className="cursor-pointer text-emerald-400 underline hover:text-emerald-300">Abmelden</button>
          </form>
        ) : null}
      </main>
    </div>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return <p className="mb-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200">{children}</p>;
}
