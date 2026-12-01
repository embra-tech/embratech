import Link from 'next/link';
import PageHeader from '../../../components/PageHeader';
import Breadcrumb from '../../../components/Breadcrumb';
import Cta from '../../../components/Cta';
import JsonLd from '../../../components/JsonLd';
import { faqPageSchema } from '../../../lib/schema';
import StockPhoto from '../../../components/StockPhoto';
import FaqAccordion from '../../../components/FaqAccordion';
import siteConfig from '../../../lib/site-config';

// 2026-10-25: copy rewritten (owner gave full permission) to read as specific and accurate: removed an
// invented "Google data confirms" claim, unsupported franchise comparisons, hype, "pages for every town"
// and an unconfirmed ServiceTitan embed; pricing aligned with /pricing; honest FAQ about the concept
// design. Layout and concept image unchanged.

// 2026-11-24 (owner's list): 190 queries in 28 days, mostly "website design for plumbers [city or state]" at
// positions 5 to 20 (independence 9.4, irving, corona, memphis 11.8, springfield 19.8), plus plumber web design
// 13/35.6, plumbing web design 5/27.4, website design for plumbers 2/27.5, plumbing web design services cost 20/11.2.
// Added a services-included section, a "plumbers in any US city" section (one natural sentence names three
// example cities; no city lists and no city pages, which Google's spam policies treat as stuffing/doorways),
// project steps, a cost heading and 4 FAQs. Title, H1, existing sections and the concept image are unchanged.
const PAGE_DESCRIPTION = 'Plumber website design for independent plumbing companies: tap-to-call on every page, emergency and scheduled service pages, license details up front. From $700.';

export const metadata = {
  title: 'Plumber Website Design: Custom Plumbing Websites',
  alternates: { canonical: '/niches/plumber-website-design' },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: 'Plumber Website Design: Custom Plumbing Websites | Embra',
    description: PAGE_DESCRIPTION,
    url: `${siteConfig.siteUrl}/niches/plumber-website-design`,
    images: [
      {
        url: '/niches/plumber-website-design/opengraph-image', // 2026-11-30: this page's own 1200×630 image (opengraph-image.jsx)
        width: 1200,
        height: 630,
        alt: 'Plumber website design by Embra Technologies',
      },
    ],
  },
};

const link = { color: 'var(--primary-bright)', textDecoration: 'underline' };
const h2 = { color: '#fff', fontSize: '2rem', marginBottom: '24px', marginTop: '48px' };
const para = { marginBottom: '20px' };

const FAQS = [
  {
    q: 'How can an independent plumber compete with franchises online?',
    a: 'Mostly on the basics customers check before they call: a complete Google Business Profile, a steady flow of genuine reviews, a clear page for each service you offer, your license and insurance details, and a phone number that is one tap away on every page. Franchises often have bigger ad budgets, but those basics are where an independent plumber can match or beat them.',
  },
  {
    q: 'What pages should a plumbing website have?',
    a: 'Besides Home, About and Contact, give each main service its own page: emergency plumbing, drain cleaning, water heater repair and installation, sewer line repair, leak detection and repiping, for example. Each page should say what the job involves, show photos of real work and end with a way to call or request a quote.',
  },
  {
    q: 'Can customers book a plumbing appointment online?',
    a: 'Yes, if your scheduling tool offers a booking link or embed, such as Calendly. We add it to the relevant pages and check that it still loads quickly on a phone. If you prefer calls for emergencies, we keep the phone number first and offer online booking only for scheduled work.',
  },
  {
    q: 'Is the website shown on this page a real plumbing client?',
    a: 'No. Apex Plumbing is a concept design we created to show the layout we recommend for plumbers. Our live client projects are in auto body repair, tree service, handyman, landscaping and laundry services, and the same principles apply. Before you commit, we design a free homepage sample for your own plumbing business.',
  },
  {
    q: 'How much do plumbing web design services cost?',
    a: 'Our Starter website is $700 total with split payments, or $600 paid in full, for a custom homepage plus 2 inner pages. Growth is $1,000 for up to 7 pages, enough for separate service pages, plus structured data and Google Business Profile setup. The optional Care Plan is $150/month. Our guide to contractor website costs compares these prices with templates and larger agencies.',
  },
  {
    q: 'Do you design websites for plumbers in my city?',
    // 2026-12-01: Springfield named ("plumber web design springfield", 35 impressions, position 19.8 in 3 months;
    // Search Console does not say which state, so no state is claimed).
    a: 'Yes. We work remotely with plumbing companies across the United States, so your location does not matter, whether you are in Springfield, Memphis or a small town. Your website is built around the towns you actually serve, with your service area shown clearly near the top so local customers can see you cover them.',
  },
  {
    q: 'Can my website promote water treatment and filtration services?',
    a: 'Yes. If you install water softeners, whole-house filtration or reverse osmosis systems, that work gets its own page: what each system does, the signs a home needs one, the brands you install and how a water test or quote works. It is planned work, so it gets a quote form rather than an emergency call button.',
  },
  {
    q: 'How long does it take to build a plumbing website?',
    a: 'Most plumbing websites take 2 to 4 weeks from the first call to launch, depending on the number of pages and how quickly photos and details are ready. The free homepage sample comes first, within 24 hours.',
  },
  {
    q: 'Can you redesign my current plumbing website without losing my Google rankings?',
    a: 'We keep your existing page addresses where we can and redirect any that change, then check Search Console after launch. No one can guarantee rankings, but those steps protect the positions your current pages have earned.',
  },
];

export default function NichePage() {
  // 2026-10-13 Phase 1: removed a second BreadcrumbList (Home > Services > page) that
  // contradicted the visible breadcrumb. <Breadcrumb> below already outputs the matching one.
  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Plumber Website Design",
      "serviceType": "Website Design for Plumbing Companies",
      "provider": { "@id": `${siteConfig.siteUrl}/#localbusiness` },
      "areaServed": { "@type": "Country", "name": "United States" },
      "description": PAGE_DESCRIPTION
    }
  ];

  return (
    <div className="page-shell">
      {/* 2026-12-01: FAQPage from the visible FAQ list below (lib/schema.js) */}
      <JsonLd data={[...jsonLdData, faqPageSchema(FAQS, `${siteConfig.siteUrl}/niches/plumber-website-design`)].filter(Boolean)} />
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumb label="Plumber Website Design" href="/niches/plumber-website-design" />
          <PageHeader
            pill="Industry Web Design"
            title={<>Plumber Website Design for Independent Plumbing Companies</>}
            sub="Websites for plumbing companies across the US: tap-to-call on every page, separate pages for emergency and scheduled work, and your license and reviews up front. Starter: $700 total with split payments, or $600 paid in full."
          />
        </div>
      </section>

      <section className="location-content" style={{ padding: '80px 0' }}>
        <div className="wrap text-content " style={{ maxWidth: 840, margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.85, color: 'var(--text-muted)' }}>

          <h2 style={h2}>What a Plumbing Website Needs to Do</h2>
          <p style={para}>Plumbing work comes in two kinds. Emergencies, like a burst pipe, a backed-up sewer line or a failed water heater, send homeowners straight to their phones to find someone who can come today. Scheduled jobs, like a tankless water heater, repiping or a bathroom remodel, give them time to compare a few companies first.</p>
          <p style={para}>A plumbing website has to serve both. Emergency callers need the phone number immediately and a clear sign that you handle urgent work. People planning a bigger job need to see your license, insurance, reviews and real photos before they trust you inside their walls and under their floors.</p>
          <p style={para}>We design plumbing websites around those two journeys, so whichever kind of customer arrives, the next step is obvious.</p>

          {/* Visual Showcase Card */}
          <div data-preview-card="true" style={{ margin: '48px 0', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--line-dark)', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--line-dark)' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56', display: 'inline-block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e', display: 'inline-block' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f', display: 'inline-block' }} />
              </div>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.06)', borderRadius: '6px', padding: '4px 12px', fontSize: '0.82rem', color: 'var(--muted-inv)', fontFamily: 'monospace' }}>
                Concept design: Apex Plumbing (sample brand, not a client)
              </div>
            </div>
            <picture>
              <source type="image/avif" srcSet="/images/optimized/plumbing-mockup-480.avif 480w, /images/optimized/plumbing-mockup-720.avif 720w, /images/optimized/plumbing-mockup-960.avif 960w" sizes="(max-width: 840px) 100vw, 840px" />
              <source type="image/webp" srcSet="/images/optimized/plumbing-mockup-480.webp 480w, /images/optimized/plumbing-mockup-720.webp 720w, /images/optimized/plumbing-mockup-960.webp 960w" sizes="(max-width: 840px) 100vw, 840px" />
              <img
                src="/images/optimized/plumbing-mockup-720.jpg"
                alt="Concept design for Apex Plumbing, a sample brand (not a real client), by Embra Technologies"
                loading="lazy"
                decoding="async"
                width={840}
                height={480}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
              />
            </picture>
            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--line-dark)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', background: 'rgba(0,0,0,0.25)' }}>
              <span style={{ fontSize: '0.88rem', color: 'var(--muted-inv)' }}>Concept design. Apex Plumbing is a sample brand we created to show the layout: tap-to-call mobile header, instant quote form and 24/7 emergency callouts.</span>
              <Link href="/contact" style={{ color: 'var(--primary-bright)', fontSize: '0.88rem', textDecoration: 'underline', fontWeight: 600 }}>See your own design free in 24 hours &rarr;</Link>
            </div>
          </div>

          <h2 style={h2}>How We Structure a Plumbing Website</h2>
          <p style={para}>1. <strong>Tap-to-call that never leaves the screen:</strong> a phone button in a header that stays visible on mobile, plus a clear &quot;emergency service&quot; message if you offer it, so an urgent caller never has to hunt for your number.</p>
          <p style={para}>2. <strong>License, insurance and reviews up front:</strong> your license number where your state requires one, insurance, years in business and recent Google reviews near the top of the page, before the visitor has to scroll.</p>
          <p style={para}>3. <strong>Emergency and scheduled work kept separate:</strong> urgent services (burst pipes, leaks, sewer backups) and planned installations (tankless water heaters, repiping, water filtration) each get their own clear pages, with the right call to action for each.</p>

          <h2 style={h2}>Plumbing Web Design Services: What Is Included</h2>
          <p style={para}>Every plumbing website we build is designed and written for your business, not adapted from a template:</p>
          <p style={para}>&bull; <strong>A page for each service</strong> you want more of: emergency plumbing, drain cleaning, water heaters (tank and tankless), sewer lines, leak detection, repiping, fixtures, and water treatment or filtration if you install it.</p>
          <p style={para}>&bull; <strong>An emergency-first mobile layout,</strong> with a call button that stays on screen and a clear message about when you take urgent calls.</p>
          <p style={para}>&bull; <strong>A short quote form,</strong> plus online booking for scheduled work if your scheduling software offers a booking link.</p>
          <p style={para}>&bull; <strong>Trust details up front:</strong> license number where your state requires one, insurance, years in business and genuine reviews.</p>
          <p style={para}>&bull; <strong>Search basics built in:</strong> page titles and headings that match how customers search, Plumber structured data, a sitemap submitted to Google, and Google Business Profile setup on the Growth plan.</p>
          <p style={para}>&bull; <strong>The writing:</strong> we write every page from a short call with you, and you check the details before anything goes live.</p>

          <StockPhoto name="stock-plumber" />

          <h2 style={h2}>Website Design for Plumbers in Any US City</h2>
          <p style={para}>You don&apos;t need a web designer in your own town. We work remotely with plumbing companies across the US, whether you are a one-truck plumber in Independence, Missouri, a growing shop in Irving, Texas or a family business in Corona, California, with calls and updates during US business hours.</p>
          <p style={para}>What changes from city to city is the competition and the way local customers search, not what makes a plumbing website work. We build your site around your real service area: your main city in the page titles and headline, the towns you cover in a clear service-area section, and your Google Business Profile linked to the right pages. Separate town pages come later, and only for towns where you have real jobs and reviews to show.</p>
          {/* 2026-11-26 (round 3): website design for plumbers memphis 12/11.8, website design for plumbers arkansas 18/11.5. */}
          <p style={para}>For local detail, including the licenses to show on your site, see our guides for <Link href="/locations/memphis" style={link}>plumbers in Memphis and the Mid-South</Link> and <Link href="/locations/arkansas" style={link}>plumbers across Arkansas</Link>.</p>

          <h2 style={h2}>Getting Found for Plumbing Searches</h2>
          <p style={para}>Most plumbing calls from search come through Google&apos;s map results and the pages below them. Every plumbing website we build includes clear service pages, a sitemap and LocalBusiness and Plumber structured data with your service area and hours. Your Google Business Profile and steady, genuine reviews matter just as much as the website.</p>
          <p style={para}>If you serve several towns, we add town pages only where there is something real to show, such as jobs you&apos;ve done and reviews from local customers, rather than copying one page and swapping the town name. Read our <Link href="/blog/local-seo-guide-for-service-businesses" style={link}>local SEO guide for home service businesses</Link>, or see our <Link href="/services/local-seo" style={link}>local SEO service</Link>.</p>

          <h2 style={h2}>Connecting Your Website to How You Work</h2>
          <p style={para}>Quote requests can arrive by email the moment they are sent, and customers can text you or message you on WhatsApp if you use it. If your scheduling software offers a booking link or embed, we add it where it helps without slowing the page down. See our <Link href="/services/website-integrations" style={link}>website integrations</Link> page for the options.</p>

          <h2 style={h2}>How a Plumbing Website Project Works</h2>
          <p style={para}>1. <strong>Free homepage sample:</strong> tell us your company name, services and service area, and we send a custom homepage design within 24 hours.</p>
          <p style={para}>2. <strong>Discovery call:</strong> we go through your services, emergency hours, the towns you cover, your license and insurance, and the photos you have.</p>
          <p style={para}>3. <strong>Design and writing:</strong> we write and design each page, and you review everything before launch.</p>
          <p style={para}>4. <strong>Launch:</strong> we publish the site, submit the sitemap to Google and connect your Google Business Profile to the right pages.</p>
          <p style={para}>Most plumbing websites take 2 to 4 weeks from the first call to launch, depending on how quickly photos and details are ready.</p>

          <h2 style={h2}>Plumbing Web Design Cost and Pricing</h2>
          <p style={para}>Published pricing, no long-term contract, and you own the finished website:</p>
          <p style={para}>&bull; <strong>Starter ($700 total with split payments, or $600 paid in full):</strong> a custom homepage plus 2 inner pages, built mobile-first with tap-to-call buttons, a quote request form and on-page SEO basics.</p>
          <p style={para}>&bull; <strong>Growth ($1,000):</strong> up to 7 pages, enough for separate water heater, drain cleaning and emergency pages, plus structured data and Google Business Profile setup.</p>
          <p style={para}>&bull; <strong>Care Plan ($150/month, optional):</strong> we keep your plumbing site hosted and secure, and update it for you, from new service areas to seasonal offers like water heater flushes. Cancel anytime.</p>
          <p style={para}>Compare every plan on our <Link href="/pricing" style={link}>pricing page</Link>, or see how a plumbing website from us compares with other options in our <Link href="/blog/website-cost-for-home-service-businesses" style={link}>contractor website cost guide</Link>.</p>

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
            <h3 style={{ color: '#fff', fontSize: '1.6rem', marginBottom: '12px', fontWeight: 700 }}>See Your Plumbing Website Before You Pay</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '620px', margin: '0 auto 24px', lineHeight: 1.6 }}>We design a custom homepage sample for your plumbing company within 24 hours, free and with no commitment.</p>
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
            <h3 style={{ color: '#fff', fontSize: '1.35rem', marginBottom: '12px' }}>Ready for a Plumbing Website That Brings in Calls?</h3>
            <p style={{ fontSize: '1rem', marginBottom: '20px', lineHeight: 1.7 }}>
              Custom plumbing websites from $700 total with split payments, or $600 paid in full. Start with a free homepage sample, ready within 24 hours.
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
