import React from 'react';
import Link from 'next/link';
import Header from '../components/Header';

function Paragraph({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

export default function AGBPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-20">
        <div id="agb" className="py-6">
          <h1 className="text-center text-2xl sm:text-3xl font-bold mb-8 text-emerald-400">Allgemeine Geschäftsbedingungen (AGB)</h1>
          <div className="max-w-3xl mx-auto space-y-10 text-slate-300 leading-7">
            <Paragraph title="§ 1 Geltungsbereich">
              <p>Diese AGB gelten für Verträge über Entrümpelung, Haushaltsauflösung, Entsorgung, Reinigung und weitere im Angebot genannte Leistungen zwischen Bayern-Rümpelprofis, Firma Karaoluk, Am Hedernfeld 26, 81375 München („wir“) und dem Kunden.</p>
            </Paragraph>

            <Paragraph title="§ 2 Angebot und Vertragsschluss">
              <p>(1) Die Besichtigung ist kostenlos und unverbindlich. Danach erhält der Kunde ein Festpreisangebot in Textform.</p>
              <p>(2) Das Angebot nennt den Leistungsumfang, die betroffenen Räume, den Festpreis, eine vereinbarte Wertanrechnung und die Art der Ausführung nach § 3.</p>
              <p>(3) Der Vertrag entsteht, wenn der Kunde das Angebot annimmt. Eine Anfrage über die Website ist noch kein Vertrag.</p>
            </Paragraph>

            <Paragraph title="§ 3 Ausführung der Arbeiten">
              <p>(1) Im Angebot steht, welche der beiden Ausführungsarten gilt:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li><strong className="text-slate-100">Eigene Ausführung:</strong> Wir führen die Arbeiten selbst oder mit von uns eingesetzten Handwerkern aus.</li>
                <li><strong className="text-slate-100">Ausführung durch Subunternehmer:</strong> Wir beauftragen eine Fachfirma, die die Arbeiten ganz oder teilweise für uns ausführt.</li>
              </ul>
              <p>(2) In beiden Fällen sind wir Vertragspartner und Ansprechpartner des Kunden. Der Kunde erhält das Angebot und die Rechnung von uns und zahlt an uns. Für die Arbeit der eingesetzten Handwerker und Subunternehmer sind wir wie für unsere eigene verantwortlich.</p>
              <p>(3) Soll statt der eigenen Ausführung ein Subunternehmer tätig werden, informieren wir den Kunden vor Beginn der Arbeiten. Der vereinbarte Festpreis ändert sich dadurch nicht.</p>
              <p>(4) Schließt der Kunde einen Vertrag unmittelbar mit einem Handwerksbetrieb, ist allein dieser Betrieb sein Vertragspartner. Für einen solchen Vertrag gelten diese AGB nicht. Wir weisen vorher ausdrücklich darauf hin, wenn wir einen Betrieb nur vermitteln.</p>
              <p>(5) Wir übergeben die Räume besenrein, also geräumt und grob gefegt, sofern nichts anderes vereinbart ist.</p>
            </Paragraph>

            <Paragraph title="§ 4 Mitwirkung des Kunden">
              <p>Der Kunde sorgt für Zugang, kennzeichnet Gegenstände, die bleiben sollen, und nennt uns bekannte Gefahrstoffe. Bargeld, Schmuck, Dokumente und Datenträger nimmt er vor Beginn an sich.</p>
            </Paragraph>

            <Paragraph title="§ 5 Preise, Zahlung und Mehraufwand">
              <p>(1) Es gilt der vereinbarte Festpreis. Er ist der Endpreis, unabhängig davon, ob wir selbst oder ein Subunternehmer die Arbeiten ausführen.</p>
              <p>(2) Unsere Leistungen sind nach § 19 UStG (Kleinunternehmerregelung) von der Umsatzsteuer befreit. Wir weisen daher keine Umsatzsteuer aus.</p>
              <p>(3) Rechnungen sind innerhalb von 10 Tagen nach Erhalt zu zahlen.</p>
              <p>(4) Mehraufwand führen wir nur nach vorheriger Vereinbarung über Umfang und Preis aus.</p>
            </Paragraph>

            <Paragraph title="§ 6 Termine und Stornierung">
              <p>Bis 48 Stunden vor Beginn kann der Kunde kostenlos absagen oder verschieben. Danach können wir die tatsächlich entstandenen Kosten berechnen. Dem Kunden bleibt der Nachweis geringerer Kosten offen. Gesetzliche Rechte, insbesondere das Widerrufsrecht, bleiben unberührt.</p>
            </Paragraph>

            <Paragraph title="§ 7 Eigentum und Verwertung">
              <p>(1) Der Kunde bestätigt im Auftrag gesondert, welche Räume und Gegenstände zur Räumung freigegeben sind und dass er darüber verfügen darf.</p>
              <p>(2) Mit dem Abtransport geht das Eigentum an allen freigegebenen Gegenständen und Materialien auf Bayern-Rümpelprofis über. Uns stehen daran sämtliche Verfügungs- und Verwertungsrechte zu. Wir dürfen sie nach eigenem Ermessen und an jedem Ort verkaufen, spenden, weiterverwenden oder im Rahmen der Gesetze entsorgen. Das gilt auch, wenn ein Subunternehmer sie für uns abtransportiert.</p>
              <p>(3) Ein Anspruch auf Beteiligung am Erlös besteht nicht, sofern keine Wertanrechnung vereinbart ist.</p>
              <p>(4) Nicht erfasst sind Bargeld, Schmuck, Edelmetalle, Wertpapiere, persönliche Dokumente, Datenträger und erkennbar versehentlich zurückgelassene oder verborgene Wertsachen. Finden wir oder ein Subunternehmer solche Gegenstände, informieren wir den Kunden und geben sie heraus.</p>
            </Paragraph>

            <Paragraph title="§ 8 Gefahrstoffe">
              <p>Asbest, Chemikalien, Öle, Druckbehälter und andere gefährliche Abfälle sind nur bei ausdrücklicher Vereinbarung Teil der Leistung. Das Eigentum daran geht nicht nach § 7 über.</p>
            </Paragraph>

            <Paragraph title="§ 9 Haftung und Versicherung">
              <p>(1) Wir haften unbeschränkt bei Vorsatz, grober Fahrlässigkeit, Verletzung von Leben, Körper oder Gesundheit und nach dem Produkthaftungsgesetz.</p>
              <p>(2) Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt. Wesentlich sind Pflichten, deren Erfüllung den Vertrag erst ermöglicht und auf die der Kunde vertrauen darf. Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen.</p>
              <p>(3) Die Absätze 1 und 2 gelten auch für das Verhalten der von uns eingesetzten Handwerker und Subunternehmer.</p>
              <p>(4) Gesetzliche Mängelrechte bleiben bestehen.</p>
              <p>(5) Wir unterhalten eine Betriebshaftpflichtversicherung.</p>
            </Paragraph>

            <Paragraph title="§ 10 Widerrufsrecht">
              <p>Verbrauchern steht bei Verträgen im Fernabsatz oder außerhalb von Geschäftsräumen grundsätzlich ein 14-tägiges Widerrufsrecht zu. Einzelheiten enthält die gesonderte Widerrufsbelehrung mit Muster-Formular, die der Kunde mit dem Angebot erhält. Vor Fristablauf beginnen wir nur auf ausdrücklichen Wunsch des Kunden.</p>
            </Paragraph>

            <Paragraph title="§ 11 Datenschutz">
              <p>Es gilt unsere <Link href="/datenschutz" className="text-emerald-400 hover:underline">Datenschutzerklärung</Link>.</p>
            </Paragraph>

            <Paragraph title="§ 12 Schlussbestimmungen">
              <p>Es gilt deutsches Recht; zwingende Verbraucherschutzvorschriften bleiben unberührt. Gegenüber Kaufleuten ist München Gerichtsstand. Wir nehmen nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil. Ist eine Klausel unwirksam, bleibt der übrige Vertrag bestehen.</p>
            </Paragraph>

            <p className="text-sm text-slate-400">Stand: Dezember 2026</p>
          </div>
        </div>
      </main>
    </div>
  );
}
