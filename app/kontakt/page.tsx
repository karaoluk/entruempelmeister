import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '../components/ContactForm';
import Header from '../components/Header';
import { pillClass } from '../components/MoreInfo';

export const metadata: Metadata = {
  title: 'Kontakt | Bayern-Rümpelprofis',
  description:
    'Kontaktieren Sie Bayern-Rümpelprofis in München per Telefon, WhatsApp oder E-Mail und vereinbaren Sie eine kostenlose Besichtigung.',
  alternates: { canonical: '/kontakt' },
};

const cardClass = 'rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-lg shadow-black/20';

export default function KontaktPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-center text-3xl md:text-4xl font-bold text-emerald-400">Kontakt</h1>
        <p className="mt-4 mx-auto max-w-3xl text-center text-slate-300">
          Rufen Sie uns an oder schreiben Sie uns – gerne vereinbaren wir eine kostenlose und unverbindliche Besichtigung.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <section className={cardClass}>
            <h2 className="text-xl font-semibold text-white mb-3">Telefon</h2>
            <p className="text-slate-300 mb-6">+49 163 9603781</p>
            <a href="tel:+491639603781" className={pillClass}>Jetzt anrufen</a>
          </section>
          <section className={cardClass}>
            <h2 className="text-xl font-semibold text-white mb-3">WhatsApp</h2>
            <p className="text-slate-300 mb-6">+49 163 9603781</p>
            <a href="https://wa.me/491639603781" target="_blank" rel="noopener noreferrer" className={pillClass}>WhatsApp öffnen</a>
          </section>
          <section className={cardClass}>
            <h2 className="text-xl font-semibold text-white mb-3">E-Mail</h2>
            <p className="text-slate-300 mb-6 break-words">Info@bayern-ruempelprofis.de</p>
            <a href="mailto:Info@bayern-ruempelprofis.de" className={pillClass}>E-Mail schreiben</a>
          </section>
        </div>

        <section id="formular" className={`${cardClass} mt-8`}>
          <h2 className="text-xl font-semibold text-white mb-6">Nachricht senden</h2>
          <ContactForm />
        </section>

        <section className={`${cardClass} mt-8`}>
          <h2 className="text-xl font-semibold text-white mb-3">Adresse</h2>
          <address className="not-italic text-slate-300 leading-7">
            Bayern-Rümpelprofis
            <br />Am Hedernfeld 26
            <br />81375 München
          </address>
          <Link href="/hizmet-bolgelerimiz" className="mt-4 inline-block text-emerald-400 hover:underline">
            Unsere Einsatzgebiete ansehen
          </Link>
        </section>
      </main>
    </div>
  );
}
