import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Header from '../components/Header';

export const metadata: Metadata = {
  title: 'Gartenarbeit in München | Bayern-Rümpelprofis',
  description:
    'Rasenpflege, Hecken- und Strauchschnitt, Unkrautentfernung und Laubentsorgung in München und Umgebung.',
  alternates: { canonical: '/gartenarbeit' },
};

export default function GartenarbeitPage() {
  const images = [
    { src: '/images/gartenarbeit.webp', alt: 'Garten mit Rasen, Blumenbeeten und Gartenhaus' },
    { src: '/images/hecke-in-form.webp', alt: 'In Form geschnittene Hecke' },
    { src: '/images/garten-heckenschnitt.webp', alt: 'Heckenschnitt im Garten' },
    { src: '/images/hecke-geschnitten.webp', alt: 'Frisch geschnittene Hecke mit Schnittgut' },
    { src: '/images/garten-neupflanzung.webp', alt: 'Vorbereitetes Beet mit neuen Pflanzen' },
    { src: '/images/hecke-gepflanzt.webp', alt: 'Neu gepflanzte Hecke am Weg' },
    { src: '/images/bagger-wurzeln.webp', alt: 'Minibagger entfernt Baumstümpfe' },
    { src: '/images/bagger-garten.webp', alt: 'Minibagger bei Erdarbeiten im Garten' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-emerald-400">Gartenarbeit</h1>
          <Link href="/#dienstleistungen" className="text-slate-300 hover:underline">Zurück</Link>
        </div>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-black/20">
          <h2 className="text-xl font-semibold text-white mb-4">Galerie</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map(({ src, alt }) => (
              <div key={src} className="w-full h-48 overflow-hidden rounded-md bg-slate-800">
                <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-center" />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-black/20">
          <h2 className="text-xl font-semibold text-white mb-4">Unsere Gartenarbeiten</h2>
          <p className="text-slate-300 leading-7">Wir bieten professionellen Gartenservice: Rasenpflege, Hecken- und Strauchschnitt, Unkrautentfernung, Laubentsorgung und saisonale Aufräumarbeiten. Unsere Leistungen sind flexibel und anpassbar an Ihre Bedürfnisse.</p>
        </section>
      </main>
    </div>
  );
}
