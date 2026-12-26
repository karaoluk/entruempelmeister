import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getViewer } from '../../lib/auth';
import { getOwnBetrieb } from '../../lib/handwerker';
import Shell from './Shell';
import { BetriebForm } from './forms';

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const viewer = await getViewer();
  if (!viewer) redirect((await searchParams).bestaetigt ? '/handwerker/anmelden?bestaetigt=1' : '/handwerker/anmelden');
  if (!viewer.emailVerified) redirect('/handwerker/bestaetigen');
  if (viewer.isAdmin) redirect('/admin/handwerker');

  const betrieb = await getOwnBetrieb();
  if (!betrieb) {
    return (
      <Shell title="Angaben zum Betrieb" intro="Schritt 2 von 2. Danach prüfen wir Ihre Registrierung." loggedIn={viewer.email}>
        <BetriebForm name={viewer.name} />
      </Shell>
    );
  }
  if (betrieb.status === 'pending') {
    return (
      <Shell title="Ihre Registrierung wird geprüft" loggedIn={viewer.email}>
        <p className="leading-7 text-slate-300">
          Danke, wir haben die Angaben zu <strong className="text-white">{betrieb.firma}</strong> erhalten. Sobald wir Sie freigeschaltet haben,
          sehen Sie nach der Anmeldung hier Ihren Bereich.
        </p>
      </Shell>
    );
  }
  if (betrieb.status !== 'approved') {
    return (
      <Shell title="Keine Freischaltung" loggedIn={viewer.email}>
        <p className="leading-7 text-slate-300">
          Ihr Betrieb ist nicht freigeschaltet. Bei Fragen erreichen Sie uns über die <Link href="/kontakt" className="text-emerald-400 underline">Kontaktseite</Link>.
        </p>
      </Shell>
    );
  }

  const rows = [
    ['Firma', betrieb.firma],
    ['Ansprechpartner', betrieb.ansprechpartner],
    ['Telefon', betrieb.telefon],
    ['Gewerk', betrieb.gewerk],
    ['Einsatzgebiet', betrieb.region],
    [
      'Vermittlungsbedingungen',
      `Stand ${betrieb.termsVersion}, akzeptiert am ${betrieb.termsAcceptedAt.toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin' })}`,
    ],
  ];
  return (
    <Shell title={`Willkommen, ${betrieb.firma}`} intro="Ihr Betrieb ist freigeschaltet." loggedIn={viewer.email}>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold text-white">Aufträge</h2>
        <p className="mt-2 leading-7 text-slate-300">Hier gibt es noch keine Aufträge. Wir melden uns, wenn ein Auftrag zu Ihrem Betrieb passt.</p>
      </section>
      <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="font-semibold text-white">Ihre Angaben</h2>
        <dl className="mt-4 space-y-3 text-sm">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-slate-400">{label}</dt>
              <dd className="break-words text-slate-100">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-slate-400">Änderungen teilen Sie uns bitte über die Kontaktseite mit.</p>
      </section>
    </Shell>
  );
}
