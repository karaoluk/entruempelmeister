import type { Metadata } from 'next';
import LegalPage, { Paragraph } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Widerrufsbelehrung | Bayern-Rümpelprofis',
  description: 'Widerrufsbelehrung und Muster-Widerrufsformular für Verträge mit Bayern-Rümpelprofis, Firma Karaoluk.',
  alternates: { canonical: '/widerruf' },
};

const formFields = [
  'Dienstleistung / Auftragsnummer',
  'Bestellt am (*)/erhalten am (*)',
  'Name des/der Verbraucher(s)',
  'Anschrift des/der Verbraucher(s)',
  'Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)',
  'Datum',
];

export default function WiderrufPage() {
  return (
    <LegalPage title="Widerrufsbelehrung" stand="Entwurf, Dezember 2026">
      <p>Diese Belehrung gilt für Verbraucher, die mit Bayern-Rümpelprofis (Firma Karaoluk) einen Vertrag im Fernabsatz oder außerhalb von Geschäftsräumen schließen. Bei vermittelten Aufträgen belehrt der Handwerksbetrieb über den Vertrag mit ihm selbst.</p>

      {/* Gesetzliches Muster: Anlage 1 zu Art. 246a § 1 Abs. 2 Satz 2 EGBGB. Wortlaut nicht umformulieren. */}
      <Paragraph title="Widerrufsrecht">
        <p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.</p>
        <p>Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
        <p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Abdullah Karaoluk, Bayern-Rümpelprofis, Firma Karaoluk, Am Hedernfeld 26, 81375 München, Telefon: +49 163 9603781, E-Mail: Info@bayern-ruempelprofis.de) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
        <p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>
      </Paragraph>

      <Paragraph title="Folgen des Widerrufs">
        <p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.</p>
        <p>Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.</p>
      </Paragraph>

      {/* Gesetzliches Muster: Anlage 2 zu Art. 246a § 1 Abs. 2 Satz 1 Nr. 1 EGBGB. */}
      <Paragraph title="Muster-Widerrufsformular">
        <p>(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)</p>
        <p>An Abdullah Karaoluk, Bayern-Rümpelprofis, Firma Karaoluk, Am Hedernfeld 26, 81375 München, E-Mail: Info@bayern-ruempelprofis.de:</p>
        <p>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*):</p>
        <ul className="space-y-5 pt-2">
          {formFields.map((field) => (
            <li key={field} className="border-b border-slate-600 pb-6">{field}:</li>
          ))}
        </ul>
        <p>(*) Unzutreffendes streichen.</p>
      </Paragraph>

      {/* Vor dem Merge nach anwaltlicher Prüfung entfernen und oben „Entwurf“ streichen. */}
      <p className="rounded-xl border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-amber-100">
        <strong lang="tr">Bu taslak ön taslaktır, yayına veya imzaya açmadan önce bir avukat tarafından incelenmelidir.</strong>{' '}
        (Vorläufiger Entwurf: vor Veröffentlichung oder Unterschrift anwaltlich prüfen lassen.)
      </p>
    </LegalPage>
  );
}
