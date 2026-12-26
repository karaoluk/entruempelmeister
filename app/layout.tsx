import type { Metadata } from 'next';
import { SITE_URL } from './site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Bayern-Rümpelprofis | Entrümpelung & Haushaltsauflösung München',
  description: 'Professionelle Entrümpelung, Haushaltsauflösung und Entsorgung in München und Umgebung. Schnell, zuverlässig und fair. Jetzt Angebot einholen!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'Bayern-Rümpelprofis',
    'legalName': 'Firma Karaoluk',
    'image': `${SITE_URL}/images/anhaenger-moebel.webp`,
    '@id': SITE_URL,
    'url': SITE_URL,
    'telephone': '+491639603781',
    'email': 'info@bayern-ruempelprofis.de',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Am Hedernfeld 26',
      'addressLocality': 'München',
      'postalCode': '81375',
      'addressCountry': 'DE'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 48.1180,
      'longitude': 11.4870
    },
    'areaServed': ['München', 'Bayern'],
    'priceRange': '€€'
  };

  return (
    <html lang="de">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}