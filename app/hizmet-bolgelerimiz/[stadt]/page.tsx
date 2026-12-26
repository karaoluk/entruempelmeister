import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '../../components/Header'
import FAQ from '../../components/FAQ'
import { allCities, findCityBySlug } from '../cities'

export function generateStaticParams() {
  return allCities().map(({ slug }) => ({ stadt: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ stadt: string }> }) {
  const { stadt } = await params
  const name = findCityBySlug(stadt)
  if (!name) return {}

  return {
    title: `Entrümpelung & Hausauflösung in ${name} | Bayern-Rümpelprofis`,
    description: `Professionelle Entrümpelung, Haushaltsauflösung und Entsorgung in ${name}. Kostenlose Besichtigung, transparentes Festpreisangebot, schnelle Termine.`,
  }
}

export default async function CityPage({ params }: { params: Promise<{ stadt: string }> }) {
  const { stadt } = await params
  const name = findCityBySlug(stadt)
  if (!name) notFound()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold">Entrümpelung &amp; Hausauflösung in {name}</h1>
          <p className="mt-2 text-slate-300 max-w-3xl mx-auto">
            Professionelle Entrümpelung, Haushaltsauflösung und Entsorgung in {name} — kostenlose Besichtigung,
            transparentes Festpreisangebot, schnelle Termine.
          </p>
        </header>

        <FAQ stadt={name} />

        <section className="mt-10 text-center">
          <p className="text-slate-300">Sie benötigen eine individuelle Offerte oder ein kurzfristiges Angebot in {name}?</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/kontakt" className="inline-block rounded-full bg-emerald-500 px-5 py-2 text-slate-950 font-semibold">
              Kontaktieren Sie uns
            </Link>
            <Link href="/hizmet-bolgelerimiz" className="inline-block rounded-full border border-slate-700 px-5 py-2 text-slate-200">
              Alle Einsatzgebiete
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
