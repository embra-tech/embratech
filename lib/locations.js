// 2026-11-30: location list moved here from app/locations/[city]/page.jsx (unchanged) so the page and its
// share image (opengraph-image.jsx) read the same names.
// 2026-10-27: six city guides added from Search Console city queries (lib/cityGuides.js).
import { CITY_GUIDE_LIST } from './cityGuides';

export const LOCATIONS = [
  { slug: 'los-angeles', name: 'Los Angeles', state: 'CA' },
  { slug: 'chicago', name: 'Chicago', state: 'IL' },
  { slug: 'alaska', name: 'Alaska', state: 'AK' },
  { slug: 'gulf-coast', name: 'the Gulf Coast', state: 'Region' },
  { slug: 'brooklyn', name: 'Brooklyn', state: 'NY' },
  ...CITY_GUIDE_LIST.map((g) => ({ slug: g.slug, name: g.display, state: g.state })),
];
