"use client"
import React, { useRef } from 'react'
import Link from 'next/link'
import { cityNameFromItem, slugify } from './cities'

type Section = {
  id: string
  title: string
  items: string[]
}

export default function Accordion({ sections }: { sections: Section[] }) {
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = sections.length - 1
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = index === last ? 0 : index + 1
      btnRefs.current[next]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = index === 0 ? last : index - 1
      btnRefs.current[prev]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      btnRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      btnRefs.current[last]?.focus()
    }
  }

  return (
    <div className="space-y-3" role="presentation">
      {sections.map((s, i) => (
        <div key={s.id} className="rounded-lg bg-slate-900/60 border border-slate-800">
          <h3>
            <button
              ref={(el) => { btnRefs.current[i] = el }}
              aria-controls={`panel-${s.id}`}
              aria-expanded={false}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="w-full text-left px-4 py-3 flex items-center justify-between gap-4 font-semibold text-emerald-400"
              onClick={(ev) => {
                const btn = ev.currentTarget
                const expanded = btn.getAttribute('aria-expanded') === 'true'
                btn.setAttribute('aria-expanded', String(!expanded))
                const panel = document.getElementById(`panel-${s.id}`)
                if (panel) {
                  panel.hidden = expanded
                }
              }}
            >
              <span>{s.title}</span>
              <span aria-hidden className="text-slate-300">▸</span>
            </button>
          </h3>

          <div id={`panel-${s.id}`} hidden className="px-4 py-3 text-slate-200">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {s.items.map((it) => (
                <li key={it} className="py-1">
                  <Link
                    href={`/hizmet-bolgelerimiz/${slugify(cityNameFromItem(it))}`}
                    className="hover:text-emerald-300 hover:underline"
                  >
                    {it}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}
