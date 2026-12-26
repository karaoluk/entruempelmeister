import type { Metadata } from 'next';
import Header from '../components/Header';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung | Bayern-Rümpelprofis',
  description:
    'Informationen zur Verarbeitung personenbezogener Daten auf der Website von Bayern-Rümpelprofis.',
  alternates: { canonical: '/datenschutz' },
};

export default function DatenschutzPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
    <main className="max-w-4xl mx-auto px-4 py-12 text-slate-300">
      <h1 className="text-3xl font-bold text-white mb-6">Datenschutzerklärung</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">1. Datenschutz auf einen Blick</h2>
        <h3 className="text-lg font-medium text-slate-200 mb-2">Allgemeine Hinweise</h3>
        <p className="text-slate-400 leading-7 mb-4">
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">2. Allgemeine Hinweise und Pflichtinformationen</h2>
        <h3 className="text-lg font-medium text-slate-200 mb-2">Hinweis zur verantwortlichen Stelle</h3>
        <p className="text-slate-400 leading-7 mb-2">
          Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
        </p>
        <address className="not-italic text-slate-200 mb-4 border-l-2 border-emerald-500 pl-4 py-1">
          <strong>Firma Karaoluk</strong><br />
          Abdullah Karaoluk<br />
          Am Hedernfeld 26<br />
          81375 München<br />
          Deutschland<br /><br />
          Telefon: +49 163 9603781<br />
          E-Mail: info@bayern-ruempelprofis.de
        </address>
        <p className="text-slate-400 leading-7 mb-4">
          Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">3. Datenerfassung auf dieser Website</h2>
        <h3 className="text-lg font-medium text-slate-200 mb-2">Anfrage per E-Mail, Telefon oder WhatsApp</h3>
        <p className="text-slate-400 leading-7 mb-4">
          Wenn Sie uns per E-Mail, Telefon oder WhatsApp kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO.
        </p>
        <h3 className="text-lg font-medium text-slate-200 mb-2">Kontaktformular</h3>
        <p className="text-slate-400 leading-7 mb-4">
          Das Kontaktformular bereitet aus Ihren Angaben eine Nachricht in WhatsApp oder in Ihrem E-Mail-Programm vor. Auf dieser Website werden die Angaben nicht gespeichert. Erst wenn Sie die Nachricht dort absenden, erhalten wir Name, E-Mail-Adresse, Telefonnummer (freiwillig), gewünschte Leistung, Ihre Nachricht sowie Ihre Auswahl und Zustimmung zu unseren Bedingungen. Wir nutzen die Daten, um Ihre Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO), und die Zustimmung als Nachweis (Art. 6 Abs. 1 lit. f DSGVO). Wir löschen sie, sobald sie dafür nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen gelten.
        </p>
        <h3 className="text-lg font-medium text-slate-200 mb-2">Registrierung für Handwerksbetriebe</h3>
        <p className="text-slate-400 leading-7 mb-4">
          Wenn Sie sich als Handwerksbetrieb registrieren, speichern wir Name, E-Mail-Adresse, Passwort (nur als Hash), Firmenname, Ansprechpartner, Telefonnummer, Gewerk, Einsatzgebiet sowie Version und Zeitpunkt Ihrer Zustimmung zu den Vermittlungsbedingungen. Wir nutzen die Angaben, um Ihr Konto zu führen, die Registrierung zu prüfen und Aufträge zu vermitteln (Art. 6 Abs. 1 lit. b DSGVO), und die Zustimmung als Nachweis (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p className="text-slate-400 leading-7 mb-4">
          Bei der Anmeldung speichert der Anmeldedienst auch IP-Adresse und Browserkennung. Außerdem zählen wir Anmeldeversuche unter einem Hashwert aus E-Mail- bzw. IP-Adresse, um Konten vor Missbrauch zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Damit Sie angemeldet bleiben, setzen wir technisch notwendige Cookies (§ 25 Abs. 2 TDDDG). Sie werden beim Abmelden gelöscht und verfallen sonst nach Ablauf der Sitzung.
        </p>
        <p className="text-slate-400 leading-7 mb-4">
          Datenbank und Anmeldedienst betreibt Neon (Databricks, Inc., USA) in unserem Auftrag. Dabei können Daten in die USA übertragen werden. Wir löschen Ihr Konto auf Ihren Wunsch, soweit keine gesetzlichen Aufbewahrungsfristen gelten.
        </p>
        <h3 className="text-lg font-medium text-slate-200 mb-2">Hosting</h3>
        <p className="text-slate-400 leading-7 mb-4">
          Diese Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf verarbeitet Vercel technische Zugriffsdaten wie IP-Adresse, Zeitpunkt und aufgerufene Seite, damit die Website sicher ausgeliefert werden kann (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übertragen werden.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">4. Ihre Rechte</h2>
        <p className="text-slate-400 leading-7 mb-4">
          Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten sowie deren Berichtigung oder Löschung zu verlangen.
        </p>
      </section>
    </main>
    </div>
  );
}