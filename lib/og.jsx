// 2026-11-30: per-page share images (Open Graph / Twitter), 1200×630.
// Until now every page shared one square 1024×1024 image (app/opengraph-image.jpg), which social sites crop
// and which says nothing about the page being shared. Route files named opengraph-image.jsx / twitter-image.jsx
// call ogImage() with the page's own heading. File-based images take priority over the openGraph.images set
// in each page's metadata; pages without such a file keep the existing image.
// Uses the font bundled with next/og (Noto Sans), so no font files are fetched at build time.
import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function ogImage({ eyebrow, title, subtitle }) {
  const titleSize = title.length > 70 ? 54 : title.length > 45 ? 62 : 70;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#05070d',
          backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(59,130,246,0.35), rgba(5,7,13,0) 55%)',
          color: '#ffffff',
          fontFamily: 'Noto Sans',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              backgroundColor: '#2563eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px',
              color: '#ffffff',
            }}
          >
            E
          </div>
          <div style={{ display: 'flex', fontSize: '30px', color: '#e5e7eb' }}>Embra Technologies</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow ? (
            <div style={{ display: 'flex', fontSize: '26px', color: '#60a5fa', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px' }}>
              {eyebrow}
            </div>
          ) : null}
          <div style={{ display: 'flex' }}>
            <div style={{ width: '8px', backgroundColor: '#3b82f6', borderRadius: '4px', marginRight: '28px' }} />
            <div style={{ display: 'flex', flex: 1, fontSize: `${titleSize}px`, lineHeight: 1.15, color: '#ffffff' }}>{title}</div>
          </div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: '28px', color: '#9ca3af', marginTop: '24px', marginLeft: '36px' }}>{subtitle}</div>
          ) : null}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24px', color: '#9ca3af' }}>
          <div style={{ display: 'flex' }}>Custom websites and local SEO for home service businesses</div>
          <div style={{ display: 'flex', color: '#60a5fa' }}>embratechnologies.org</div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
