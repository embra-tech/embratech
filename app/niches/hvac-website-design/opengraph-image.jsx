// 2026-11-30: share image with this page's own heading (see lib/og.jsx).
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/og';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'HVAC Website Design for Heating and Cooling Contractors';

export default function Image() {
  return ogImage({ eyebrow: 'Website design', title: 'HVAC Website Design for Heating and Cooling Contractors' });
}
