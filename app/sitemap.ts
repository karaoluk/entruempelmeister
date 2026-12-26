import type { MetadataRoute } from 'next';
import { allCities } from './hizmet-bolgelerimiz/cities';
import { SITE_URL } from './site';

export const dynamic = 'force-static';

const pages = [
  '',
  '/kontakt',
  '/faq',
  '/gartenarbeit',
  '/hizmet-bolgelerimiz',
  '/agb',
  '/widerruf',
  '/vermittlungsbedingungen/kunden',
  '/vermittlungsbedingungen/handwerker',
  '/impressum',
  '/datenschutz',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...allCities().map(({ slug }) => ({ url: `${SITE_URL}/hizmet-bolgelerimiz/${slug}` })),
  ];
}
