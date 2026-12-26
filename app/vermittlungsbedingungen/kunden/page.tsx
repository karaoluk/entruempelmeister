import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { Paragraph } from '../../components/LegalPage';

export const metadata: Metadata = {
  title: 'Vermittlungsbedingungen für Kunden | Bayern-Rümpelprofis',
  description: 'Bedingungen für Aufträge, die Bayern-Rümpelprofis an selbstständige Handwerksbetriebe vermittelt.',
  alternates: { canonical: '/vermittlungsbedingungen/kunden' },
};

export default function VermittlungKundenPage() {
  return (
    <LegalPage title="Vermittlungsbedingungen für Kunden" stand="Dezember 2026">
      <Paragraph title="§ 1 Unsere Rolle">
        <p>(1) Bayern-Rümpelprofis, Firma Karaoluk, Am Hedernfeld 26, 81375 München („wir“), vermittelt Aufträge an selbstständige Handwerksbetriebe („Betrieb“).</p>
        <p>(2) Der Vertrag über die Arbeiten entsteht nur zwischen Kunde und Betrieb. Name und Anschrift des Betriebs nennen wir dem Kunden vor Vertragsschluss.</p>
        <p>(3) Übernehmen wir einen Auftrag selbst, gelten stattdessen unsere <Link href="/agb" className="text-emerald-400 hover:underline">AGB</Link>.</p>
      </Paragraph>

      <Paragraph title="§ 2 Kosten der Vermittlung">
        <p>Die Vermittlung ist für den Kunden kostenlos. Vom Betrieb erhalten wir eine Provision.</p>
      </Paragraph>

      <Paragraph title="§ 3 Ausführung und Zahlung">
        <p>Der Betrieb erstellt Angebot und Rechnung, erhält die Zahlung und ist für Ausführung, Mängel und Schäden verantwortlich.</p>
      </Paragraph>

      <Paragraph title="§ 4 Übernahme von Gegenständen">
        <p>(1) Im Vermittlungsauftrag wählt der Kunde ausdrücklich eine Möglichkeit:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong className="text-slate-100">Übernahme durch Bayern-Rümpelprofis (Regelfall):</strong> Wir dürfen aus den freigegebenen Gegenständen auswählen, welche wir übernehmen.</li>
          <li><strong className="text-slate-100">Alles durch den Betrieb:</strong> Der Kunde möchte, dass der Betrieb die gesamte Räumung einschließlich der Verwertung übernimmt.</li>
        </ul>
        <p>(2) Im Regelfall geht das Eigentum an den ausgewählten Gegenständen mit der Abholung auf uns über. Wir dürfen sie frei verwenden, verkaufen, spenden oder im Rahmen der Gesetze entsorgen. Ein Anspruch auf Erlösbeteiligung besteht nur, wenn sie vereinbart ist.</p>
        <p>(3) Nicht ausgewählte Gegenstände räumt der Betrieb nach seinem Vertrag mit dem Kunden. Wir treffen unsere Auswahl so, dass der vereinbarte Termin nicht gefährdet wird.</p>
        <p>(4) Der Kunde bestätigt, dass er über die freigegebenen Gegenstände verfügen darf.</p>
        <p>(5) Ausgenommen sind Bargeld, Schmuck, Edelmetalle, Wertpapiere, persönliche Dokumente, Datenträger und erkennbar versehentlich zurückgelassene oder verborgene Wertsachen. Finden wir sie, geben wir sie dem Kunden heraus.</p>
      </Paragraph>

      <Paragraph title="§ 5 Haftung">
        <p>(1) Für die Leistung des Betriebs haften wir nicht. Für unsere eigene Tätigkeit haften wir unbeschränkt bei Vorsatz, grober Fahrlässigkeit und Verletzung von Leben, Körper oder Gesundheit.</p>
        <p>(2) Bei leicht fahrlässiger Verletzung wesentlicher Pflichten ist unsere Haftung auf den typischen, vorhersehbaren Schaden begrenzt, im Übrigen ausgeschlossen. Zwingende gesetzliche Haftung bleibt unberührt.</p>
      </Paragraph>

      <Paragraph title="§ 6 Datenschutz und Widerruf">
        <p>Die zur Vermittlung nötigen Daten geben wir an den ausgewählten Betrieb weiter. Es gilt unsere <Link href="/datenschutz" className="text-emerald-400 hover:underline">Datenschutzerklärung</Link>. Gesetzliche Widerrufsrechte bleiben unberührt.</p>
      </Paragraph>
    </LegalPage>
  );
}
