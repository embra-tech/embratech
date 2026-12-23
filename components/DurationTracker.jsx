'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// Records page views, visible time, scroll depth and contact actions, and sends them to /api/track.
// Never records what a visitor types. Field reference: docs/visitor-tracking.md

const SESSION_MAX_AGE = 30 * 60; // seconds; same as lib/tracking.js
const MAX_PAGE_MS = 1_800_000; // ignore visible time past 30 min on one page
const MAX_ACTIVITIES = 50; // per page view

// ── Helpers ─────────────────────────────────────────────────────────────────
function newId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
}

function readSession() {
  try {
    const match = document.cookie.match(/(?:^|;\s*)embra_session=([^;]*)/);
    const session = match && JSON.parse(decodeURIComponent(match[1]));
    return session && typeof session.id === 'string' ? session : null;
  } catch (e) {
    return null;
  }
}

function saveSession(session) {
  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `embra_session=${encodeURIComponent(JSON.stringify(session))}; Max-Age=${SESSION_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  } catch (e) {}
}

// The cookie can be missing: it lasts 30 minutes, and a page restored from the browser's cache never
// reaches the server that sets it. Start a new session here instead of dropping the visit.
// If the browser blocks cookies, each page view gets its own ID and is not linked to any other.
function getSession() {
  const session = readSession() || { id: newId(), ts: Date.now() };
  saveSession(session);
  const saved = readSession();
  return saved ? { ...saved, persisted: true } : { id: newId(), ts: Date.now(), persisted: false };
}

function send(event) {
  try {
    const payload = JSON.stringify([event]);
    const blob = new Blob([payload], { type: 'application/json' });
    if (navigator.sendBeacon && navigator.sendBeacon('/api/track', blob)) return;
    fetch('/api/track', {
      method: 'POST',
      body: payload,
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
    }).catch(() => {});
  } catch (e) {}
}

function isVisible() {
  return document.visibilityState === 'visible' && !document.prerendering;
}

function scrollDepth() {
  const height = document.documentElement.scrollHeight;
  return height ? Math.min(100, Math.round(((window.scrollY + window.innerHeight) / height) * 100)) : 0;
}

function initialLoadType() {
  const type = performance.getEntriesByType?.('navigation')[0]?.type;
  return type === 'reload' || type === 'back_forward' ? type : 'load';
}

// Where the visitor came from: only the other site's hostname and the campaign tags in our own link
function arrivalSource() {
  const source = {};
  try {
    const host = document.referrer && new URL(document.referrer).hostname;
    if (host && host !== window.location.hostname) source.referrer_host = host;
    const params = new URLSearchParams(window.location.search);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
      if (params.get(key)) source[key] = params.get(key);
    }
  } catch (e) {}
  return source;
}

function describeClick(link) {
  const { protocol, hostname, pathname, host } = link;
  if (protocol === 'tel:') return ['phone_click', null];
  if (protocol === 'mailto:') return ['email_click', null];
  if (hostname === 'wa.me' || hostname.endsWith('whatsapp.com')) return ['whatsapp_click', null];
  if (!/^https?:$/.test(protocol)) return null;
  if (host !== window.location.host) return ['outbound_click', hostname];
  // Other links inside the site already show up as page views
  if (pathname === '/contact') return ['cta_click', (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80)];
  return null;
}

// ── Tracker ─────────────────────────────────────────────────────────────────
function createTracker() {
  let page = null; // the page view in progress
  let pending = null; // page loaded in the background, not seen yet
  let hiddenAt = 0;
  let lastScrollCheck = 0;

  const base = () => ({
    session_id: page.session.id,
    session_persisted: page.session.persisted,
    page_id: page.id,
    path: page.path,
    nav_sequence: page.seq,
    webdriver: navigator.webdriver === true,
  });

  // Reports the visible time since the last report, so switching apps and coming back keeps counting.
  // Adding up duration_ms for one page_id gives the full time on that page.
  function flush() {
    if (!page) return;
    if (page.visibleSince) page.visibleMs += Date.now() - page.visibleSince;
    page.visibleSince = 0;

    const total = Math.min(page.visibleMs, MAX_PAGE_MS);
    const added = total - page.reportedMs;
    if (added < 300) return;
    page.reportedMs = total;
    page.scroll = Math.max(page.scroll, scrollDepth());
    send({
      ...base(),
      event_type: 'page_duration',
      duration_ms: added,
      page_total_ms: total,
      scroll_depth_pct: page.scroll,
      interacted: page.interacted,
    });

    // They were just active, so the visit continues for another 30 minutes
    if (page.session.persisted) {
      const current = readSession();
      if (!current || current.id === page.session.id) saveSession({ id: page.session.id, ts: page.session.ts });
    }
  }

  function view(path, loadType) {
    if (!isVisible()) {
      pending = { path, loadType };
      return;
    }
    pending = null;
    const now = Date.now();
    if (page && page.path === path && now - page.startedAt < 1000) return;

    const previousPath = page && loadType === 'spa' ? page.path : null;
    flush();

    let seq = 1;
    try {
      seq = (parseInt(sessionStorage.getItem('embra_nav_seq'), 10) || 0) + 1;
      sessionStorage.setItem('embra_nav_seq', String(seq));
    } catch (e) {}

    page = {
      id: newId(),
      session: getSession(),
      path,
      seq,
      startedAt: now,
      visibleSince: now,
      visibleMs: 0,
      reportedMs: 0,
      scroll: 0,
      interacted: false,
      formStarted: false,
      activities: 0,
    };
    send({
      ...base(),
      event_type: 'pageview',
      referrer_path: previousPath,
      load_type: loadType,
      ...(loadType === 'spa' ? {} : arrivalSource()),
    });
  }

  function activity(type, target) {
    if (!page || page.activities >= MAX_ACTIVITIES) return;
    page.activities += 1;
    send({ ...base(), event_type: 'activity', activity_type: type, activity_target: target, interacted: page.interacted });
  }

  function onVisibility() {
    if (!isVisible()) {
      flush();
      hiddenAt = Date.now();
    } else if (pending) {
      view(pending.path, pending.loadType);
    } else if (page && hiddenAt && Date.now() - hiddenAt >= SESSION_MAX_AGE * 1000) {
      view(page.path, 'resume'); // back to a tab left open for 30+ minutes: a new visit
    } else if (page && !page.visibleSince) {
      page.visibleSince = Date.now();
    }
  }

  function onPageShow(e) {
    if (e.persisted && page) view(page.path, 'back_forward');
  }

  function onInteract(e) {
    if (page && e.isTrusted) page.interacted = true;
  }

  function onScroll() {
    const now = Date.now();
    if (!page || now - lastScrollCheck < 500) return;
    lastScrollCheck = now;
    page.scroll = Math.max(page.scroll, scrollDepth());
  }

  function onClick(e) {
    const link = e.target.closest?.('a[href]');
    const found = link && describeClick(link);
    if (found) activity(...found);
  }

  function onFocusIn(e) {
    if (!page || page.formStarted || !e.target.closest?.('form')) return;
    page.formStarted = true;
    activity('form_start', null);
  }

  function onSubmit() {
    activity('form_submit', null);
  }

  // A tracking error must never reach the page
  const safe = (fn) => (...args) => {
    try {
      fn(...args);
    } catch (e) {}
  };

  const listeners = [
    [document, 'visibilitychange', safe(onVisibility)],
    [document, 'prerenderingchange', safe(onVisibility)],
    [window, 'pagehide', safe(flush)],
    [window, 'pageshow', safe(onPageShow)],
    [window, 'scroll', safe(onScroll)],
    [document, 'pointerdown', safe(onInteract)],
    [document, 'touchmove', safe(onInteract)],
    [document, 'wheel', safe(onInteract)],
    [document, 'keydown', safe(onInteract)],
    [document, 'click', safe(onClick)],
    [document, 'focusin', safe(onFocusIn)],
    [document, 'submit', safe(onSubmit)],
  ];
  const options = { capture: true, passive: true };

  return {
    view: safe(view),
    start: () => listeners.forEach(([target, name, fn]) => target.addEventListener(name, fn, options)),
    stop: () => listeners.forEach(([target, name, fn]) => target.removeEventListener(name, fn, options)),
  };
}

// ── Component ───────────────────────────────────────────────────────────────
export default function VisitorTracker() {
  const pathname = usePathname();
  const tracker = useRef(null);
  const loaded = useRef(false);

  useEffect(() => {
    tracker.current ??= createTracker();
    tracker.current.start();
    return () => tracker.current.stop();
  }, []);

  // Runs on first load and on every in-site navigation (usePathname ignores prefetches)
  useEffect(() => {
    tracker.current.view(pathname, loaded.current ? 'spa' : initialLoadType());
    loaded.current = true;
  }, [pathname]);

  return null;
}
