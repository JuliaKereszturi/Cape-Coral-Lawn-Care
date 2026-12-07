// ─────────────────────────────────────────────────────────────
// Composable JSON-LD @graph (SOP §8.2).
// MainLayout always outputs Organization + LocalBusiness; pages add their own
// pieces (Service, FAQPage, BlogPosting) through the `pageSchema` prop.
// ─────────────────────────────────────────────────────────────
import { SITE } from '../config/site.js';
import { LOCATIONS } from '../data/locations.js';

const SERVICE_AREAS = LOCATIONS.map((l) => l.name.replace(/ – .*/, ''));

const abs = (path = '/') => new URL(path, SITE.url).href;
export const ORG_ID = `${SITE.url}/#organization`;
export const BUSINESS_ID = `${SITE.url}/#localbusiness`;

const strip = (html = '') =>
  html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export function baseGraph() {
  const a = SITE.addressParts;
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE.name,
      url: abs('/'),
      logo: abs('/icon-512.png'),
      email: SITE.email,
      telephone: SITE.phone,
      ...(SITE.socials.length ? { sameAs: SITE.socials.map((s) => s.href) } : {}),
      legalName: SITE.legalName,
    },
    {
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      '@id': BUSINESS_ID,
      name: SITE.name,
      url: abs('/'),
      image: abs(SITE.ogImage),
      logo: abs('/icon-512.png'),
      telephone: SITE.phone,
      email: SITE.email,
      description: SITE.description,
      parentOrganization: { '@id': ORG_ID },
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.zip,
        addressCountry: a.country,
      },
      geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: SITE.mapUrl,
      areaServed: [...new Set(SERVICE_AREAS)].map((name) => ({ '@type': 'Place', name: `${name}, FL` })),
      priceRange: '$$',
    },
  ];
}

/** @type Service for /services/<slug>/ */
export function serviceSchema({ name, path, description, price }) {
  const low = price && price.match(/\$\s?([\d,]+(?:\.\d+)?)/);
  return {
    '@type': 'Service',
    '@id': `${abs(path)}#service`,
    name,
    serviceType: name,
    url: abs(path),
    ...(description ? { description } : {}),
    provider: { '@id': BUSINESS_ID },
    areaServed: [...new Set(SERVICE_AREAS)].map((n) => ({ '@type': 'Place', name: `${n}, FL` })),
    ...(low
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: low[1].replace(/,/g, ''),
            description: price,
            url: abs(path),
          },
        }
      : {}),
  };
}

/** FAQPage built from the questions shown on the page (answers may be HTML or arrays of HTML) */
export function faqSchema(faqs = [], path = '/') {
  const items = faqs
    .map((f) => ({ q: strip(f.q), a: strip(Array.isArray(f.a) ? f.a.join(' ') : f.a) }))
    .filter((f) => f.q && f.a);
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** BlogPosting for /blog/<slug>/ */
export function blogPostingSchema(post) {
  const path = `/blog/${post.slug}/`;
  return {
    '@type': 'BlogPosting',
    '@id': `${abs(path)}#article`,
    headline: strip(post.title),
    description: strip(post.excerpt).slice(0, 300),
    url: abs(path),
    mainEntityOfPage: abs(path),
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.modified || post.date).toISOString(),
    ...(post.imageUrl ? { image: post.imageUrl.startsWith('http') ? post.imageUrl : abs(post.imageUrl) } : {}),
    author: post.author ? { '@type': 'Person', name: post.author } : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}
