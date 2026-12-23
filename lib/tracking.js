import { UAParser } from 'ua-parser-js';

// Shared by middleware.js (page requests) and app/api/track (browser events), so both write the
// same visitor fields and apply the same bot rules. Field reference: docs/visitor-tracking.md

export const SESSION_COOKIE = 'embra_session';
export const SESSION_MAX_AGE = 30 * 60; // seconds

// ── Bot detection ────────────────────────────────────────────────────────────
const BOT_UA_RE =
  /bot|crawler|spider|crawling|headless|curl|wget|python-requests|python-urllib|httpx|http\.client|aiohttp|node-fetch|axios|undici|go-http-client|java\/|okhttp|scrapy|slurp|ia_archiver|google-inspectiontool|lighthouse|pagespeed|ptst|gtmetrix|semrush|ahrefs|screaming frog|facebookexternalhit|bingpreview|skypeuripreview|^whatsapp\/|chatgpt-user|claude-|perplexity|compatible;\s*(?!msie)/i;

// Small towns known for large data centers, where a visit is far more likely to be a server than a person.
// People do live there, so a match means "suspected_bot", never "bot".
const DATA_CENTER_CITIES = new Set([
  'Ashburn', 'Beauharnois', 'Boardman', 'Council Bluffs', 'Falkenstein', 'Moses Lake', 'Prineville', 'The Dalles',
]);

function classify({ ua, clientHints, city, webdriver, interacted }) {
  const bot = (reason) => ({ is_bot: true, bot_reason: reason, visitor_type: 'bot' });

  if (!ua) return bot('empty-ua');
  if (/^https?:\/\//i.test(ua)) return bot('url-in-ua');

  // CUBOT is a phone brand, not a bot
  const agent = ua.replace(/cubot/gi, '');
  const match = agent.match(BOT_UA_RE);
  if (match) {
    // Report the whole name around the match: "googlebot", "headlesschrome", "claude-agent"
    const before = agent.slice(0, match.index).match(/[\w-]*$/)[0];
    const after = agent.slice(match.index + match[0].length).match(/^[\w-]*/)[0];
    return bot(`ua-pattern:${(before + match[0].replace(/^compatible;\s*/i, '') + after).toLowerCase()}`);
  }

  if (webdriver) return bot('webdriver');
  if (/headless/i.test(clientHints || '')) return bot('client-hint:headless');

  // A tap, key press or scroll by the visitor outweighs where they connect from
  if (DATA_CENTER_CITIES.has(city) && !interacted) {
    return { is_bot: false, bot_reason: `data-center-city:${city}`, visitor_type: 'suspected_bot' };
  }
  return { is_bot: false, bot_reason: null, visitor_type: 'human' };
}

// ── Request details ──────────────────────────────────────────────────────────
// Stored IPs are shortened, as the privacy policy states: IPv4 x.y.z.0, IPv6 first three groups.
function anonymizeIp(ip) {
  if (!ip) return null;
  if (ip.includes(':')) return ip.split(':').slice(0, 3).join(':') + '::';
  const parts = ip.split('.');
  return parts.length === 4 ? `${parts[0]}.${parts[1]}.${parts[2]}.0` : null;
}

// Vercel sends city names URL-encoded ("Moses%20Lake")
function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch (e) {
    return value;
  }
}

export function describeVisitor(headers, { webdriver = false, interacted = false } = {}) {
  const ua = (headers.get('user-agent') || '').replace(/^user-agent:\s*/i, '').trim();
  const ip = (headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const city = decode(headers.get('x-vercel-ip-city') || 'Unknown');

  const parser = new UAParser(ua);
  const browser = parser.getBrowser();
  const os = parser.getOS();
  const device = parser.getDevice();
  const verdict = classify({ ua, clientHints: headers.get('sec-ch-ua'), city, webdriver, interacted });

  let deviceType = 'unknown';
  if (verdict.is_bot) deviceType = 'bot';
  else if (device.type === 'mobile' || device.type === 'tablet') deviceType = device.type;
  else if (!device.type) deviceType = 'desktop';

  // The full IP is compared here and then dropped; it is never stored.
  const internalIps = (process.env.INTERNAL_IPS || '').split(',').map((s) => s.trim()).filter(Boolean);

  return {
    ip_address: anonymizeIp(ip),
    country: headers.get('x-vercel-ip-country') || 'Unknown',
    region: headers.get('x-vercel-ip-country-region') || null,
    city,
    is_internal: internalIps.includes(ip),
    user_agent: verdict.bot_reason === 'url-in-ua' ? null : ua,
    browser_name: browser.name || 'unknown',
    browser_version: browser.version || 'unknown',
    os_name: os.name || 'unknown',
    os_version: os.version || 'unknown',
    device_type: deviceType,
    ...verdict,
  };
}

// ── Paths that are never page views ──────────────────────────────────────────
const ASSET_RE = /^\/(_next\/|api\/|images\/|favicon\.|.*\.(svg|png|jpg|jpeg|webp|avif|ico|css|js|map|woff2?|ttf|eot)$)/i;
const SKIP_PATHS = new Set(['/robots.txt', '/sitemap.xml']);

export function isAssetPath(path) {
  return ASSET_RE.test(path) || SKIP_PATHS.has(path);
}

// ── Axiom ────────────────────────────────────────────────────────────────────
// Resolves to true only when Axiom accepted the events. fetch() does not throw on a 4xx/5xx reply,
// so the status is checked here; failures show up in Vercel's logs instead of vanishing.
export async function sendToAxiom(records) {
  const token = process.env.AXIOM_TOKEN;
  const dataset = process.env.AXIOM_DATASET;
  if (!token || !dataset) {
    if (process.env.NODE_ENV !== 'production') return true;
    console.error('Visitor tracking: AXIOM_TOKEN or AXIOM_DATASET is not set, events dropped');
    return false;
  }

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(`https://api.axiom.co/v1/datasets/${dataset}/ingest`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(records),
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) return true;
      console.error(`Visitor tracking: Axiom replied ${res.status} (attempt ${attempt})`);
      if (res.status < 500 && res.status !== 429) return false; // retrying won't help
    } catch (err) {
      console.error(`Visitor tracking: Axiom request failed (attempt ${attempt}):`, err?.message || err);
    }
  }
  return false;
}
