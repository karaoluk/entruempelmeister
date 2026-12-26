import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getViewer } from '../../../lib/auth';
import { listBetriebe, type Status } from '../../../lib/handwerker';
import Shell from '../../handwerker/Shell';
import { decide } from './actions';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Handwerker freigeben | Bayern-Rümpelprofis', robots: { index: false } };

const statusLabel: Record<Status, string> = { pending: 'Wartet auf Prüfung', approved: 'Freigeschaltet', rejected: 'Nicht freigeschaltet' };
const statusClass: Record<Status, string> = {
  pending: 'bg-amber-500/15 text-amber-300',
  approved: 'bg-emerald-500/15 text-emerald-300',
  rejected: 'bg-red-500/15 text-red-300',
};

export default async function Page() {
  const viewer = await getViewer();
  if (!viewer?.isAdmin) notFound();
  const betriebe = await listBetriebe();

  return (
    <Shell title="Handwerker freigeben" wide loggedIn={viewer.email}>
      {betriebe.length === 0 ? <p className="text-slate-300">Es gibt noch keine Registrierungen.</p> : null}
      <ul className="space-y-4">
        {betriebe.map((b) => (
          <li key={b.userId} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="min-w-0 break-words text-lg font-semibold text-white">{b.firma}</h2>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass[b.status]}`}>{statusLabel[b.status]}</span>
            </div>
            <div className="mt-3 space-y-1 break-words text-sm leading-6 text-slate-300">
              <p>{b.gewerk} · {b.region}</p>
              <p>
                {b.ansprechpartner} · <a href={`tel:${b.telefon.replace(/[^\d+]/g, '')}`} className="text-emerald-400 underline">{b.telefon}</a> ·{' '}
                <a href={`mailto:${b.email}`} className="text-emerald-400 underline">{b.email}</a>
              </p>
              <p className="text-slate-400">
                Bedingungen und Provision (Stand {b.termsVersion}) akzeptiert am{' '}
                {b.termsAcceptedAt.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'medium', timeStyle: 'short' })} Uhr
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {b.status !== 'approved' ? (
                <form action={decide.bind(null, b.userId, 'approved')}>
                  <button className="cursor-pointer rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">Freischalten</button>
                </form>
              ) : null}
              {b.status !== 'rejected' ? (
                <form action={decide.bind(null, b.userId, 'rejected')}>
                  <button className="cursor-pointer rounded-full border border-slate-600 px-5 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">
                    {b.status === 'approved' ? 'Freischaltung entziehen' : 'Ablehnen'}
                  </button>
                </form>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
