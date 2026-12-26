import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '../../components/Header'
import FAQ from '../../components/FAQ'
import { allCities, findCityBySlug } from '../cities'
import { cityGeo } from '../city-geo'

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
    alternates: { canonical: `/hizmet-bolgelerimiz/${stadt}` },
  }
}

export default async function CityPage({ params }: { params: Promise<{ stadt: string }> }) {
  const { stadt } = await params
  const name = findCityBySlug(stadt)
  if (!name) notFound()

  const geo = cityGeo[stadt]
  const nearby = (geo?.nearby ?? []).flatMap((slug) => {
    const nearbyName = findCityBySlug(slug)
    return nearbyName ? [{ slug, name: nearbyName }] : []
  })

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
          <p className="mt-4 text-slate-300 max-w-3xl mx-auto">
            {geo ? (
              geo.far ? (
                <>{name} liegt rund {geo.km} km Luftlinie von unserem Standort in 81375 München entfernt und damit außerhalb unseres üblichen Umkreises von 75 km. Einsätze dort übernehmen wir nach Absprache.{' '}</>
              ) : (
                <>{name} liegt rund {geo.km} km Luftlinie von unserem Standort in 81375 München entfernt.{' '}</>
              )
            ) : null}
            Wir führen Aufträge selbst aus oder vermitteln sie an selbstständige Handwerksbetriebe. Ihren Vertragspartner
            nennen wir Ihnen vor Vertragsschluss.
          </p>
        </header>

        <FAQ stadt={name} />

        {nearby.length > 0 ? (
          <nav aria-label="Einsatzorte in der Nähe" className="mt-10 text-center">
            <h2 className="text-xl font-semibold text-white">Einsatzorte in der Nähe von {name}</h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-3">
              {nearby.map((city) => (
                <li key={city.slug}>
                  <Link href={`/hizmet-bolgelerimiz/${city.slug}`} className="inline-block rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-emerald-400 hover:text-emerald-300">
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <section className="mt-10 text-center">
          <p className="text-slate-300">Sie benötigen ein individuelles oder kurzfristiges Angebot in {name}?</p>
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
