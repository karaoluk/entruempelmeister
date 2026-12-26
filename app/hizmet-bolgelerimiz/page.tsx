import React from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import Accordion from './Accordion'
import FAQ from '../components/FAQ'
import { sections } from './cities'

export const metadata = {
  title: 'Entrümpelung & Hausauflösung in München und Umgebung | Bayern-Rümpelprofis',
  description:
    'Wir sind in 81375 München ansässig und bieten professionelle Entrümpelung und Hausauflösung im Umkreis von bis zu 75 km an, weiter entfernte Orte nach Absprache.',
  alternates: { canonical: '/hizmet-bolgelerimiz' },
}

const sortedSections = sections.map((section) => ({
  ...section,
  items: [...section.items].sort((a, b) => a.localeCompare(b, 'de')),
}))

export default function EinsatzgebietePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">Unsere Einsatzgebiete im Raum München</h1>
          <p className="mt-2 text-slate-300 max-w-3xl mx-auto">
            Unser Unternehmen ist in 81375 München ansässig. Wir bieten professionelle Entrümpelung und Hausauflösung
            in einem Umkreis von bis zu 75 km an — schnell, zuverlässig und diskret. Weiter entfernte Orte übernehmen wir
            nach Absprache. Nachfolgend finden Sie eine
            alphabetisch geordnete Übersicht unserer Einsatzorte. Für spezielle Anfragen kontaktieren Sie uns bitte direkt.
          </p>
        </header>

        <section aria-label="Einsatzgebiete">
          <Accordion sections={sortedSections} />
        </section>

        <section className="mt-16">
          <FAQ stadt="München" />
        </section>

        <section className="mt-8 text-center">
          <p className="text-slate-300">Sie benötigen ein individuelles oder kurzfristiges Angebot? Kontaktieren Sie uns.</p>
          <div className="mt-4">
            <Link href="/kontakt" className="inline-block rounded-full bg-emerald-500 px-5 py-2 text-slate-950 font-semibold">Kontaktieren Sie uns</Link>
          </div>
        </section>
      </main>
    </div>
  )
}
