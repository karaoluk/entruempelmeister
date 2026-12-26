import type { Metadata } from 'next';
import LegalPage, { Paragraph } from '../../components/LegalPage';

export const metadata: Metadata = {
  title: 'Vermittlungsbedingungen für Handwerksbetriebe | Bayern-Rümpelprofis',
  description: 'Bedingungen für selbstständige Handwerksbetriebe, die Aufträge über Bayern-Rümpelprofis erhalten.',
  alternates: { canonical: '/vermittlungsbedingungen/handwerker' },
};

export default function VermittlungHandwerkerPage() {
  return (
    <LegalPage title="Vermittlungsbedingungen für Handwerksbetriebe" stand="Dezember 2026">
      <Paragraph title="§ 1 Zusammenarbeit">
        <p>(1) Diese Bedingungen gelten zwischen Bayern-Rümpelprofis, Firma Karaoluk, Am Hedernfeld 26, 81375 München („wir“), und selbstständigen Handwerksbetrieben („Betrieb“), denen wir Aufträge vermitteln.</p>
        <p>(2) Der Betrieb handelt selbstständig, im eigenen Namen und auf eigene Rechnung. Er kann jeden Auftrag annehmen oder ablehnen.</p>
        <p>(3) Er verfügt über Gewerbeanmeldung, nötige Genehmigungen und eine Betriebshaftpflichtversicherung und weist diese auf Verlangen nach.</p>
      </Paragraph>

      <Paragraph title="§ 2 Provision">
        <p>(1) Für jeden vermittelten Auftrag zahlt der Betrieb eine Provision von 15 % bis 25 % der Netto-Auftragssumme.</p>
        <p>(2) Den Satz legen wir innerhalb dieser Spanne für jeden Auftrag nach billigem Ermessen (§ 315 BGB) fest. Maßgeblich sind Auftragsgröße, Vermittlungsaufwand und Umfang der Verwertung durch den Betrieb.</p>
        <p>(3) Wir teilen den Satz vor der Annahme in Textform mit. Mit der Annahme ist er für diesen Auftrag verbindlich. Der Betrieb kann eine unbillige Festsetzung gerichtlich überprüfen lassen.</p>
        <p>(4) Der Anspruch entsteht, wenn der Vertrag zwischen Kunde und Betrieb zustande kommt. Die Provision ist 14 Tage nach Zahlung des Kunden fällig, bei Teilzahlungen anteilig. Mehraufträge am selben Objekt zählen mit.</p>
        <p>(5) Der Betrieb teilt uns die Auftragssumme mit und legt auf Verlangen die Rechnung vor.</p>
        <p>(6) Nach § 19 UStG weisen wir keine Umsatzsteuer aus.</p>
      </Paragraph>

      <Paragraph title="§ 3 Gegenstände">
        <p>(1) Das Recht, Gegenstände auszuwählen und zu übernehmen, liegt im Regelfall bei uns. Der Betrieb lässt sie bis zu unserer Entscheidung unberührt und entsorgt danach den Rest.</p>
        <p>(2) Hat der Kunde ausdrücklich „Alles durch den Betrieb“ gewählt, liegt die Verwertung beim Betrieb.</p>
        <p>(3) Gefundene Wertsachen und Dokumente meldet und übergibt der Betrieb unverzüglich dem Kunden.</p>
      </Paragraph>

      <Paragraph title="§ 4 Pflichten gegenüber dem Kunden">
        <p>Der Betrieb weist sich als Vertragspartner aus, stellt eine eigene Rechnung, entsorgt fachgerecht und hält den Datenschutz ein. Von Ansprüchen Dritter aus seinen Arbeiten stellt er uns frei, soweit er sie zu vertreten hat.</p>
      </Paragraph>

      <Paragraph title="§ 5 Schlussbestimmungen">
        <p>Es gilt deutsches Recht. Unter Kaufleuten ist München Gerichtsstand. Ist eine Klausel unwirksam, bleibt der übrige Vertrag bestehen.</p>
      </Paragraph>
    </LegalPage>
  );
}
