import Link from 'next/link';
import PageHeader from '../../../components/PageHeader';
import Breadcrumb from '../../../components/Breadcrumb';
import Cta from '../../../components/Cta';
import JsonLd from '../../../components/JsonLd';
import { faqPageSchema } from '../../../lib/schema';
import StockPhoto from '../../../components/StockPhoto';
import FaqAccordion from '../../../components/FaqAccordion';
import siteConfig from '../../../lib/site-config';

// 2026-10-26: copy rewritten (batch 2): plain, specific copy replacing the old template; removed an
// unsourced price example and hype ("visual psychology", "hardscape artisans", "high-converting");
// built around the real V Vasquez project; pricing aligned; 6 FAQs. Layout and V Vasquez image unchanged.

const PAGE_DESCRIPTION = 'Landscaping website design for lawn care, landscaping and hardscape companies: project galleries, clear services and easy quote requests. From $700 ($600 paid in full).';

export const metadata = {
  title: 'Landscaping Website Design for Lawn Care Companies',
  alternates: { canonical: '/niches/landscaping-website-design' },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: 'Landscaping Website Design for Lawn Care Companies | Embra',
    description: PAGE_DESCRIPTION,
    url: `${siteConfig.siteUrl}/niches/landscaping-website-design`,
    images: [
      {
        url: '/niches/landscaping-website-design/opengraph-image', // 2026-11-30: this page's own 1200×630 image (opengraph-image.jsx)
        width: 1200,
        height: 630,
        alt: 'Landscaping website design by Embra Technologies',
      },
    ],
  },
};

const link = { color: 'var(--primary-bright)', textDecoration: 'underline' };
const h2 = { color: '#fff', fontSize: '2rem', marginBottom: '24px', marginTop: '48px' };
const para = { marginBottom: '20px' };

const FAQS = [
  {
    q: 'What should a landscaping website show first?',
    a: 'Photos of your own work, the services you offer, the areas you cover and a quick way to request a quote. For landscaping, real before-and-after photos persuade far more than stock images.',
  },
  {
    q: 'Can our website separate weekly lawn care from bigger projects?',
    a: 'Yes. Recurring services like mowing, cleanups and irrigation checks get their own pages with a simple sign-up or quote form, while larger projects like patios, retaining walls or new plantings get gallery-led pages with a consultation request.',
  },
  {
    q: 'Can customers send photos of their yard for a quote?',
    a: 'Yes. We can add a quote form where customers describe the job and upload photos of their yard, so you can judge the work before visiting.',
  },
  {
    // 2026-11-26 (round 3): website design for irrigation companies 21/33.9.
    q: 'Do you design websites for irrigation companies?',
    a: 'Yes. Irrigation and sprinkler companies get separate pages for repairs, installations, drip systems, start-ups and winterization, with seasonal booking forms and any licenses or backflow certifications shown clearly. The Growth plan ($1,000, up to 7 pages) usually fits an irrigation business.',
  },
  {
    q: 'Have you built a landscaping website before?',
    a: 'Yes. We built the website for V Vasquez Handyman LLC in Merced, CA, which does lawn care, concrete and irrigation work. Each service has its own section, and the quote form pre-selects the service the visitor was viewing.',
  },
  {
    q: 'How much does a landscaping website cost?',
    a: 'Our Starter website is $700 total with split payments, or $600 paid in full, for a custom homepage plus 2 inner pages. Growth is $1,000 for up to 7 pages, enough for separate lawn care, hardscape, irrigation and gallery pages, plus structured data and Google Business Profile setup.',
  },
  {
    q: 'Do you work with landscaping companies in my area?',
    a: 'Yes. We work remotely with landscaping and lawn care companies across the US. Your website is built around the towns you actually serve.',
  },
];

export default function NichePage() {
  // 2026-10-13 Phase 1: removed a second BreadcrumbList (Home > Services > page) that
  // contradicted the visible breadcrumb. <Breadcrumb> below already outputs the matching one.
  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Landscaping Website Design",
      "serviceType": "Website Design for Landscaping and Lawn Care Companies",
      "provider": { "@id": `${siteConfig.siteUrl}/#localbusiness` },
      "areaServed": { "@type": "Country", "name": "United States" },
      "description": PAGE_DESCRIPTION
    }
  ];

  return (
    <div className="page-shell">
      {/* 2026-12-01: FAQPage from the visible FAQ list below (lib/schema.js) */}
      <JsonLd data={[...jsonLdData, faqPageSchema(FAQS, `${siteConfig.siteUrl}/niches/landscaping-website-design`)].filter(Boolean)} />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumb label="Landscaping Website Design" href="/niches/landscaping-website-design" />
          <PageHeader
            pill="Industry Web Design"
            title={<>Landscaping Website Design for Lawn Care and Landscaping Companies</>}
            sub="Websites for landscaping, lawn care and hardscape companies across the US: real project photos, clear services and easy quote requests. Starter: $700 total with split payments, or $600 paid in full."
          />
        </div>
      </section>

      <section className="location-content" style={{ padding: '80px 0' }}>
        <div className="wrap text-content " style={{ maxWidth: 840, margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.85, color: 'var(--text-muted)' }}>

          <h2 style={h2}>What a Landscaping Website Needs to Do</h2>
          <p style={para}>Landscaping is bought with the eyes. Whether a homeowner wants weekly mowing, a spring cleanup, a new patio or an irrigation system, they decide based on what your past work looks like and how easy you are to reach.</p>
          <p style={para}>Blurry stock photos, a cluttered template or a slow photo slider that stalls on a phone send them back to the search results. A landscaping website should show your best real work quickly, explain your services clearly and make asking for a quote effortless.</p>
          <p style={para}>We build custom websites for landscaping, lawn care and hardscape companies with fast photo galleries, clear service pages and simple quote forms.</p>

          {/* Visual Showcase Card */}
          <div data-preview-card="true" style={{ margin: '48px 0', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--line-dark)', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--line-dark)' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56', display: 'inline-block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f', display: 'inline-block' }} />
              </div>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: '6px', padding: '4px 12px', fontSize: '0.82rem', color: 'var(--muted-inv)', fontFamily: 'monospace' }}>
                vvasquezhandymanllc.net
              </div>
            </div>
            <picture>
              <source type="image/avif" srcSet="/images/optimized/vvasquez-480.avif 480w, /images/optimized/vvasquez-720.avif 720w, /images/optimized/vvasquez-960.avif 960w" sizes="(max-width: 840px) 100vw, 840px" />
              <source type="image/webp" srcSet="/images/optimized/vvasquez-480.webp 480w, /images/optimized/vvasquez-720.webp 720w, /images/optimized/vvasquez-960.webp 960w" sizes="(max-width: 840px) 100vw, 840px" />
              <img
                src="/images/optimized/vvasquez-720.jpg"
                alt="V Vasquez LLC website preview designed by Embra Technologies"
                loading="lazy"
                decoding="async"
                width={840}
                height={480}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
              />
            </picture>
            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--line-dark)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', background: 'rgba(0,0,0,0.25)' }}>
              <span style={{ fontSize: '0.88rem', color: 'var(--muted-inv)' }}>Live Landscaping &amp; Concrete Project: V Vasquez LLC, Merced, CA. Service catalog with a pre-filled quote form.</span>
              <Link href="/portfolio/vvasquez-handyman" style={{ color: 'var(--primary-bright)', fontSize: '0.88rem', textDecoration: 'underline' }}>Read V Vasquez Case Study &rarr;</Link>
            </div>
          </div>

          <h2 style={h2}>How We Structure a Landscaping Website</h2>
          <p style={para}>1. <strong>Your real work, front and center:</strong> fast-loading galleries of finished lawns, patios and plantings, organized by type of work, with before-and-after pairs where you have them.</p>
          <p style={para}>2. <strong>Recurring services and projects kept separate:</strong> weekly lawn care, seasonal cleanups and irrigation checks get simple quote or sign-up forms, while bigger projects get gallery-led pages and a consultation request.</p>
          <p style={para}>3. <strong>Quote requests that save you a trip:</strong> a form that asks for the address, the service and photos of the yard, so you can price small jobs without visiting first.</p>

          <h2 style={h2}>Landscaping Website Example: V Vasquez Handyman LLC</h2>
          <p style={para}>For <Link href="/portfolio/vvasquez-handyman" style={link}>V Vasquez Handyman LLC</Link> in Merced, CA, which does lawn care, concrete and irrigation work, we replaced a generic template with a clear catalog of services. Each service has its own section, and the quote form pre-selects the service the visitor was viewing, so requests arrive with the right context. The case study links to the site&apos;s live PageSpeed report.</p>

          <StockPhoto name="stock-landscaping" />

          {/* 2026-11-26 (round 3): Search Console "website design for irrigation companies" (21 impressions in 3 months, position 33.9). */}
          <h2 style={h2}>Website Design for Irrigation and Sprinkler Companies</h2>
          <p style={para}>Irrigation companies sell two different things: installations, which are planned projects, and service calls (a broken sprinkler head, a leak, a controller that won&apos;t run), which are urgent and seasonal. Their websites work best when the two are kept apart.</p>
          <ul style={{ ...para, paddingLeft: '20px', lineHeight: 1.8 }}>
            <li><strong>A page for each service:</strong> sprinkler repair, new system installation, drip irrigation, spring start-ups, fall winterization or blowouts in freezing climates, smart controller upgrades and backflow testing if you are certified for it.</li>
            <li><strong>Seasonal booking:</strong> start-up and winterization pages with a simple booking form, live a few weeks before each season, plus a maintenance plan sign-up for repeat customers.</li>
            <li><strong>Licenses and certifications:</strong> some states license irrigation work (Texas, for example, requires a licensed irrigator through the TCEQ), and many water utilities require certified backflow testers. Show the ones you hold.</li>
            <li><strong>Water-saving work:</strong> if your area has watering restrictions or utility rebates for smart controllers or drip conversions, explain them accurately and link to the official program instead of quoting amounts that may change.</li>
          </ul>
          <p style={para}>The <Link href="/portfolio/vvasquez-handyman" style={link}>V Vasquez Handyman LLC</Link> website above follows this pattern: irrigation has its own section next to lawn care and concrete, and the quote form arrives already set to the service the customer was reading about.</p>

          <h2 style={h2}>Local SEO for Landscaping Companies</h2>
          <p style={para}>Homeowners usually search for &quot;lawn care near me,&quot; &quot;landscaper&quot; or &quot;patio installation&quot; plus their town, and many of those calls come through your Google Business Profile. A complete profile with real project photos and steady reviews matters as much as the website.</p>
          <p style={para}>We add LocalBusiness structured data, give each service its own page, and add town pages only where you have real jobs and reviews to show. Read our <Link href="/blog/local-seo-guide-for-service-businesses" style={link}>local SEO guide for home service businesses</Link>, or see our <Link href="/services/local-seo" style={link}>local SEO service</Link>.</p>

          <h2 style={h2}>Pricing for Landscaping Websites</h2>
          <p style={para}>Published pricing, no long-term contract, and you own the finished website:</p>
          <p style={para}>&bull; <strong>Starter ($700 total with split payments, or $600 paid in full):</strong> a custom homepage plus 2 inner pages, built mobile-first with tap-to-call buttons, a quote request form and on-page SEO basics.</p>
          <p style={para}>&bull; <strong>Growth ($1,000):</strong> up to 7 pages, enough for separate lawn care, hardscape, irrigation and gallery pages, plus structured data and Google Business Profile setup.</p>
          <p style={para}>&bull; <strong>Care Plan ($150/month, optional):</strong> each season we refresh your gallery with new yards and projects, and keep the site hosted, secure and monitored. Cancel anytime.</p>
          <p style={para}>See the full plan list on our <Link href="/pricing" style={link}>pricing page</Link>, or compare landscaping website options in our <Link href="/blog/website-cost-for-home-service-businesses" style={link}>website cost guide</Link>.</p>

          {/* Mid-Content Conversion CTA Box */}
          <div data-mid-cta="true" style={{
            margin: '56px 0',
            padding: '40px 32px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(16,185,129,0.05) 100%)',
            border: '1px solid var(--line-dark)',
            textAlign: 'center'
          }}>
            <span className="badge-pill" style={{ marginBottom: '16px', display: 'inline-block' }}>24-Hour Free Sample</span>
            <h3 style={{ color: '#fff', fontSize: '1.6rem', marginBottom: '12px', fontWeight: 700 }}>See Your Landscaping Website Before You Pay</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '620px', margin: '0 auto 24px', lineHeight: 1.6 }}>We design a custom homepage sample for your landscaping company within 24 hours, free and with no commitment.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', alignItems: 'center' }}>
              <Link href="/contact" className="btn-flip btn-primary btn-large">
                <span className="btn-flip-inner">
                  <span className="btn-flip-state">Claim Free Homepage Sample &rarr;</span>
                  <span className="btn-flip-state" aria-hidden="true">Claim Free Homepage Sample &rarr;</span>
                </span>
              </Link>
              <a href={`tel:${siteConfig.phone}`} className="btn-flip btn-ghost btn-large">
                <span className="btn-flip-inner">
                  <span className="btn-flip-state">Call {siteConfig.phoneDisplay}</span>
                  <span className="btn-flip-state" aria-hidden="true">Call {siteConfig.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </div>

          <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '28px', marginTop: '56px' }}>Frequently Asked Questions</h2>
          <div style={{ marginTop: '24px', marginBottom: '40px' }}>
            <FaqAccordion items={FAQS} />
          </div>

          <div style={{ marginTop: '48px', padding: '32px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--line-dark)' }}>
            <h3 style={{ color: '#fff', fontSize: '1.35rem', marginBottom: '12px' }}>Ready for a Landscaping Website That Shows Your Best Work?</h3>
            <p style={{ fontSize: '1rem', marginBottom: '20px', lineHeight: 1.7 }}>
              Custom landscaping websites from $700 total with split payments, or $600 paid in full. Start with a free homepage sample, ready within 24 hours.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <Link href="/contact" style={{ color: 'var(--primary-bright)', textDecoration: 'underline', fontWeight: 600 }}>Request Free 24-Hour Sample &rarr;</Link>
              <Link href="/pricing" style={{ color: 'var(--primary-bright)', textDecoration: 'underline', fontWeight: 600 }}>Explore Full Pricing Details &rarr;</Link>
              <Link href="/services" style={{ color: 'var(--primary-bright)', textDecoration: 'underline', fontWeight: 600 }}>View All Web &amp; SEO Services &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <Cta variant="default" />
    </div>
  );
}
