import { faqItems } from './faq-data'

export default function FAQ({ stadt }: { stadt: string }) {
  const items = faqItems.map(({ q, a }) => ({
    q: q.replaceAll('{stadt}', stadt),
    a: a.replaceAll('{stadt}', stadt),
  }))

  return (
    <section aria-label="FAQ" className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-emerald-400 text-center mb-8">
        Häufig gestellte Fragen (FAQ) – Entrümpelung, Haushaltsauflösung &amp; Entsorgung in {stadt}
      </h2>
      <div className="space-y-3">
        {items.map(({ q, a }, i) => (
          <details key={i} className="rounded-lg bg-slate-900/60 border border-slate-800 px-4 py-3">
            <summary className="cursor-pointer font-semibold text-white marker:text-emerald-400">
              {i + 1}. {q}
            </summary>
            <p className="mt-2 text-slate-300 whitespace-pre-line">{a}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />
    </section>
  )
}
