"use client";
import Link from 'next/link';
import React, { useState } from 'react';

const navLinks = [
  { href: '/#dienstleistungen', label: 'Dienstleistungen' },
  { href: '/#uber-uns', label: 'Über Uns' },
  { href: '/#preise', label: 'Preise' },
  { href: '/faq', label: 'FAQ' },
  { href: '/agb', label: 'AGB' },
  { href: '/impressum', label: 'Impressum' },
  { href: '/datenschutz', label: 'Datenschutz' },
];

export default function Header() {
  const [showMakler, setShowMakler] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  function openMakler() {
    setMenuOpen(false);
    setShowMakler(true);
  }

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800"
        onKeyDown={(e) => { if (e.key === 'Escape') setMenuOpen(false); }}
      >
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-white font-extrabold text-lg sm:text-xl hover:text-emerald-300 transition whitespace-nowrap">
            Bayern-Rümpelprofis
          </Link>

          <nav aria-label="Hauptnavigation" className="hidden lg:flex items-center gap-4 text-sm text-slate-200">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="hover:underline whitespace-nowrap">{label}</Link>
            ))}
            <button type="button" onClick={openMakler} className="cursor-pointer hover:underline whitespace-nowrap">Makler-Service</button>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/kontakt" className="hidden sm:inline-block rounded-full bg-slate-800/70 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">Kontakt</Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-800/90 text-slate-200 hover:bg-slate-700"
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">
                <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav id="mobile-menu" aria-label="Mobile Navigation" className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-800 px-6 py-3 text-slate-200">
            {[...navLinks, { href: '/kontakt', label: 'Kontakt' }, { href: '/handwerker', label: 'Handwerker-Login' }].map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)} className="block py-3 hover:text-emerald-300">{label}</Link>
            ))}
            <button type="button" onClick={openMakler} className="block w-full cursor-pointer py-3 text-left hover:text-emerald-300">Makler-Service</button>
          </nav>
        ) : null}
      </header>

      {showMakler ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
          <div role="dialog" aria-modal="true" aria-labelledby="makler-title" className="w-full max-w-xl rounded-3xl border border-slate-700 bg-slate-950/95 p-8 shadow-2xl shadow-black/60 backdrop-blur-lg">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Makler-Service</p>
                <h2 id="makler-title" className="mt-3 text-2xl font-semibold text-white">Exklusives Makler-Netzwerk</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowMakler(false)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800/90 text-slate-200 hover:bg-slate-700"
                aria-label="Modal schließen"
              >
                ×
              </button>
            </div>
            <p className="mt-6 text-slate-300 leading-8">
              Wir bieten Ihnen die Möglichkeit, Ihre von uns entrümpelte Immobilie direkt an unser exklusives Makler-Netzwerk zu vermitteln. Dieser Service ist für Sie vollkommen kostenlos und unverbindlich.
            </p>
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setShowMakler(false)}
                className="rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
