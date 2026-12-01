// 2026-11-30: per-location share image (see lib/og.jsx).
import { LOCATIONS } from '../../../lib/locations';
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Embra Technologies: websites and local SEO for service businesses';

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ city: loc.slug }));
}

export default function Image({ params }) {
  const loc = LOCATIONS.find((l) => l.slug === params.city);
  const name = loc ? loc.name : 'your area';
  return ogImage({ eyebrow: 'Service area', title: `Websites & SEO for Service Businesses in ${name}` });
}
