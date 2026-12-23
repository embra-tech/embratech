import { NextResponse } from 'next/server';
import { SESSION_COOKIE, SESSION_MAX_AGE, describeVisitor, sendToAxiom } from './lib/tracking';

// ── Session cookie + page request log ───────────────────────────
// 1. Gives each visit an ID (embra_session) and extends it by 30 minutes on every page request.
//    The value never changes during a visit.
// 2. Logs one "page_request" per page a browser actually opens, so a visit is on record even when the
//    browser blocks scripts, cookies or /api/track. Prefetches and preloads are not logged.
//    Page views, time on page and activity come from components/DurationTracker.jsx via /api/track.
//
// 2026-10-01: the former "bot-optimized serving" branch was removed.
// It rewrote search-engine crawlers (Googlebot, Bingbot, Lighthouse…) to
// /api/__bot, but that route was never built (underscore-prefixed folders
// are private in the App Router), so every crawler received a 404 and the
// site could not be indexed. Crawlers now receive exactly the same response
// as visitors. Details and revert steps: INDEXING_FIX_CHANGELOG.md
// 2026-11-24: the Lighthouse/PageSpeed rewrite to /api/bot-proxy was removed. It served speed-testing
// tools a copy of each page with every <script> stripped ("instant 100/100 score"), so PageSpeed scores
// did not describe what visitors get. Speed tests now receive exactly the same response as visitors.
export function middleware(request, event) {
  const response = NextResponse.next();
  const { headers } = request;
  const { pathname } = request.nextUrl;

  // Background fetches (link prefetches, in-site navigation data) must not start or alter a session
  const dest = headers.get('sec-fetch-dest');
  if (dest && dest !== 'document') return response;

  let session = null;
  try {
    const saved = JSON.parse(request.cookies.get(SESSION_COOKIE)?.value);
    if (typeof saved?.id === 'string') session = saved;
  } catch (e) {}
  if (!session) session = { id: crypto.randomUUID(), ts: Date.now() };

  response.cookies.set(SESSION_COOKIE, JSON.stringify(session), {
    maxAge: SESSION_MAX_AGE,
    path: '/',
    sameSite: 'lax',
    // HTTPS-only in production; still readable by DurationTracker (not httpOnly).
    secure: process.env.NODE_ENV === 'production',
  });

  const preloading = /prefetch|prerender/i.test(headers.get('sec-purpose') || headers.get('purpose') || '');
  if (request.method === 'GET' && dest === 'document' && !preloading && !pathname.startsWith('/.')) {
    // waitUntil: runs after the response is sent, so logging never slows a page down
    event.waitUntil(
      sendToAxiom([
        {
          type: 'visitor_tracking',
          event_type: 'page_request',
          session_id: session.id,
          path: pathname,
          ...describeVisitor(headers),
          timestamp: new Date().toISOString(),
        },
      ])
    );
  }

  return response;
}

export const config = {
  // Exclude: API routes, static files, Next internals, all asset extensions
  matcher: '/((?!api|_next|favicon\\.|images|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpg|jpeg|webp|avif|ico|css|js|map|woff2?|ttf|eot)$).*)',
};
