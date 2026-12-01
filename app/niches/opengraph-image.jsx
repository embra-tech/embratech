// 2026-11-30: share image with this page's own heading (see lib/og.jsx).
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '../../lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Websites for Home Service Businesses';

export default function Image() {
  return ogImage({ eyebrow: 'Industries', title: 'Websites for Home Service Businesses', subtitle: 'Plumbers, HVAC, roofers, handymen, auto body, landscaping and tree services' });
}
