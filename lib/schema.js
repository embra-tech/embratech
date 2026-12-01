// 2026-12-01: structured data helpers for location and industry pages.
// FAQPage: the same questions and answers that are visible on the page (Google shows FAQ rich results
// only for some sites, but Bing, AI assistants and Google's own systems still read the Q&A pairs).
// Service (locations): what we offer for that area, priced like the pricing page. Remote service,
// so areaServed names the area without claiming an office there.
import siteConfig from './site-config';

export function faqPageSchema(faqs, pageUrl) {
  const items = (faqs || []).filter((f) => f && typeof f.q === 'string' && typeof f.a === 'string');
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

const PLACE_NAMES = {
  'los-angeles': 'Los Angeles, CA',
  chicago: 'Chicago, IL',
  brooklyn: 'Brooklyn, NY',
  alaska: 'Alaska',
  arkansas: 'Arkansas',
  alabama: 'Alabama',
};
const STATES = new Set(['alaska', 'arkansas', 'alabama']);

export function locationServiceSchema({ slug, name, description }) {
  const url = `${siteConfig.siteUrl}/locations/${slug}`;
  const place = PLACE_NAMES[slug] || name;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: `Website design and local SEO for service businesses in ${place}`,
    serviceType: ['Website design', 'Local SEO'],
    provider: { '@id': `${siteConfig.siteUrl}/#localbusiness` },
    areaServed: { '@type': STATES.has(slug) ? 'State' : 'Place', name: place },
    url,
    description,
    offers: {
      '@type': 'Offer',
      price: '700',
      priceCurrency: 'USD',
      description: 'Starter website: a custom homepage plus 2 inner pages ($600 if paid in full)',
      url: `${siteConfig.siteUrl}/pricing`,
    },
  };
}
