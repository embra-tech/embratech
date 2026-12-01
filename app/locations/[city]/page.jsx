import { notFound } from 'next/navigation';
import LocationClient from './LocationClient';
import siteConfig from '../../../lib/site-config';
import { CITY_GUIDES } from '../../../lib/cityGuides';
import { LOCATIONS } from '../../../lib/locations';
import JsonLd from '../../../components/JsonLd';
import { faqPageSchema, locationServiceSchema } from '../../../lib/schema';

export const dynamicParams = false;

// 2026-11-30: LOCATIONS moved to lib/locations.js (same list) so the share image can read it too.

// 2026-11-18: search descriptions written for click-through, leading with what people in each city search for (Search Console, US).
// 2026-12-01: moved out of generateMetadata (unchanged) so the page's structured data uses the same description.
const CITY_DESC = {
  chicago: 'HVAC SEO and websites for Chicago heating, cooling and home service companies. Free local SEO review; websites from $700, or $600 paid in full.',
  'los-angeles': 'Websites and local SEO for Los Angeles HVAC, plumbing, auto body and home service businesses. Websites from $700; free homepage sample in 24 hours.',
  brooklyn: 'HVAC SEO, websites and local SEO for Brooklyn service businesses. Free local SEO review; websites from $700, or $600 paid in full.',
  alaska: 'Websites and SEO for Alaska HVAC, auto body, plumbing and home service businesses, from Anchorage to Fairbanks. Websites from $700; free homepage sample.',
};

function descFor(loc, guide) {
  return guide ? guide.metaDescription : (CITY_DESC[loc.slug] || `Websites and local SEO for service businesses in ${loc.name}: plumbers, HVAC, roofers, tree services, handymen and auto body shops. Free homepage sample in 24 hours.`);
}

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({
    city: loc.slug,
  }));
}

export function generateMetadata({ params }) {
  const loc = LOCATIONS.find(l => l.slug === params.city);
  if (!loc) return {};
  const guide = CITY_GUIDES[params.city];
  const url = `${siteConfig.siteUrl}/locations/${params.city}`;
  const desc = descFor(loc, guide);
  
  // 2026-10-13 Phase 1: "| Embra" removed here; the root layout's title template adds it.
  // 2026-10-13 (option B): "Agency in X" implied an office there; now "for X businesses".
  // 2026-10-25: matches the US query "website for service businesses in los angeles" (36 impressions, pos 60).
  // 2026-11-02: Chicago leads with HVAC SEO (top Chicago query: "seo company for hvac repair in chicago", 42 impressions).
  const titleText = guide
    ? guide.metaTitle
    : loc.slug === 'chicago'
      ? 'HVAC SEO & Websites for Chicago Service Businesses'
      : loc.slug === 'alaska'
        ? 'Alaska HVAC, Auto Body & Contractor Websites and SEO'
        : loc.slug === 'brooklyn'
          ? 'Websites & SEO for Service Businesses in Brooklyn, NY'
          : `Websites & SEO for Service Businesses in ${loc.name}`;

  const meta = {
    title: titleText,
    alternates: { canonical: `/locations/${params.city}` },
    description: desc,
    openGraph: {
      title: `${titleText} | ${siteConfig.brandName}`,
      description: desc,
      url,
      images: [
        {
          url: `/locations/${params.city}/opengraph-image`, // 2026-11-30: this page's own 1200×630 image (opengraph-image.jsx)
          width: 1200,
          height: 630,
          alt: `Embra Technologies, Web Design & SEO in ${loc.name}`,
        },
      ],
    },
  };

  if (params.city === 'gulf-coast') {
    meta.robots = { index: false, follow: true };
  }

  return meta;
}

export default function LocationPage({ params }) {
  const loc = LOCATIONS.find(l => l.slug === params.city);
  if (!loc) notFound();

  const guide = CITY_GUIDES[params.city] || null;
  // 2026-12-01: Service markup for the area, plus FAQPage from the guide's visible questions.
  // The noindexed gulf-coast page gets none.
  const url = `${siteConfig.siteUrl}/locations/${params.city}`;
  const schema = params.city === 'gulf-coast'
    ? null
    : [locationServiceSchema({ slug: loc.slug, name: loc.name, description: descFor(loc, guide) }), guide ? faqPageSchema(guide.faqs, url) : null].filter(Boolean);

  return (
    <>
      <JsonLd data={schema} />
      <LocationClient loc={loc} guide={guide} />
    </>
  );
}
