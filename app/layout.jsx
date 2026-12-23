import localFont from 'next/font/local';
import './globals.css';
import ThemeProvider from '../components/ThemeProvider';
import ScrollManager from '../components/ScrollManager';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import CookieBanner from '../components/CookieBanner';
import DurationTracker from '../components/DurationTracker';
import PremiumFx from '../components/PremiumFx';
import PageTransition from '../components/PageTransition';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import siteConfig from '../lib/site-config';
import JsonLd from '../components/JsonLd';

// 2026-12-23: fonts are loaded from app/fonts instead of next/font/google. Google sometimes answers with font
// links that have no file extension, which crashes the Next.js 14 build (vercel/next.js#99114). These are the
// same variable font files Google served (Figtree v9, Inter v21, JetBrains Mono v24; Latin characters only).
const figtree = localFont({
  src: './fonts/figtree-latin.woff2',
  weight: '300 900',
  variable: '--font-figtree',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '400 700',
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport = {
  themeColor: '#0b0c10',
  width: 'device-width',
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.svg',
    apple: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  title: {
    default: `${siteConfig.brandName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.brandName,
    type: 'website',
    locale: 'en_US',
    url: siteConfig.siteUrl,
    images: [
      {
        url: siteConfig.ogImage,
        width: siteConfig.ogImageWidth,
        height: siteConfig.ogImageHeight,
        alt: `${siteConfig.brandName}, ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.social.twitter ? `@${new URL(siteConfig.social.twitter).pathname.replace(/^\/+|\/+$/g, '')}` : undefined,
    creator: siteConfig.social.twitter ? `@${new URL(siteConfig.social.twitter).pathname.replace(/^\/+|\/+$/g, '')}` : undefined,
    images: [siteConfig.ogImage],
  },
};

const globalSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.siteUrl}/#organization`,
    "name": siteConfig.legalName,
    "url": siteConfig.siteUrl,
    "logo": `${siteConfig.siteUrl}${siteConfig.logo}`,
    // 2026-12-01: fuller entity description for search engines and AI assistants: what the company does,
    // who founded it (same Person @id as the About page and blog bylines), how to reach sales, and its topics.
    "description": siteConfig.description,
    "foundingDate": String(siteConfig.foundingYear),
    "founder": { "@type": "Person", "@id": `${siteConfig.siteUrl}/about#founder`, "name": siteConfig.author.name },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "contactType": "sales",
        "telephone": siteConfig.phone,
        "email": siteConfig.email,
        "areaServed": "US",
        "availableLanguage": "English"
      }
    ],
    "knowsAbout": [
      "Website design for home service businesses",
      "Local SEO",
      "Google Business Profile optimization",
      "HVAC website design",
      "Plumber website design",
      "Roofing website design",
      "Handyman website design",
      "Auto body shop website design",
      "Landscaping and tree service website design"
    ],
    // 2026-11-24: sameAs only when we have real profiles (see lib/site-config.js)
    ...(Object.values(siteConfig.social).some(Boolean) ? { "sameAs": Object.values(siteConfig.social).filter(Boolean) } : {}),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.siteUrl}/#localbusiness`,
    // 2026-11-24: same name as the Organization entity (was "Embra" here, "Embra Technologies" there).
    // 2026-10-26: short brand name for brand searches ("embra", "what is embra"). Not "Embra Inc.", which may be another company.
    "name": siteConfig.legalName,
    "alternateName": ["Embra", "embratechnologies.org"],
    "url": siteConfig.siteUrl,
    "logo": `${siteConfig.siteUrl}${siteConfig.logo}`,
    "image": `${siteConfig.siteUrl}${siteConfig.ogImage}`,
    "description": siteConfig.description,
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "priceRange": "$$",
    "foundingDate": String(siteConfig.foundingYear),
    // 2026-10-13 (option B, owner approved): no street address. Embra is a remote team serving the US.
    // Add a real, staffed US address here once the US entity is registered.
    "areaServed": { "@type": "Country", "name": "United States" },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    ]
  }
];

export default function RootLayout({ children }) {
  return (
    // 2026-10-20: font variable classes moved from <body> to <html>. globals.css reads them in :root
    // (--ff-display / --ff-body), which can't see variables defined on <body>, so every page was
    // rendering in the browser's default serif (Times New Roman) instead of Figtree/Inter.
    // 2026-11-18: lang "en-US" (was "en"): the site is written for US businesses in American English.
    <html lang="en-US" data-theme="obsidian" className={`${figtree.variable} ${inter.variable} ${jetbrains.variable}`}>
      <head>
        {/* 2026-11-24: crawlers only. Speed tests (Lighthouse/PageSpeed, GTmetrix, WebPageTest, ?psi=1) used
            to get this light mode too, so their scores did not reflect what visitors get. They now see
            the same page as everyone else. Googlebot keeps it: same content, no animations. */}
        <script dangerouslySetInnerHTML={{ __html: `
          if (/googlebot|google-inspectiontool|headlesschrome/i.test(navigator.userAgent)) {
            document.documentElement.setAttribute('data-bot', 'true');
          }
        ` }} />
      </head>
      <body>
        <ThemeProvider>
          <ScrollManager>
            <a href="#main" className="skip-link">Skip to main content</a>
            <Navbar />
            <main id="main">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <CookieBanner />
            <DurationTracker />
            {/* 2026-11-20: pointer effects and route sweep on inner pages and the homepage (nothing for bots) */}
            <PremiumFx />
            {/* 2026-11-20: depth-shift transition when opening a case study (never on first load; chess grid removed) */}
            <PageTransition />
            <JsonLd data={globalSchema} />
            <Analytics />
            <SpeedInsights />
          </ScrollManager>
        </ThemeProvider>
      </body>
    </html>
  );
}
