import { NextResponse } from 'next/server';
import { describeVisitor, isAssetPath, sendToAxiom } from '../../../lib/tracking';

// Receives browser events from components/DurationTracker.jsx, adds the visitor's network, location,
// device and bot verdict, and stores them in Axiom. Field reference: docs/visitor-tracking.md

const EVENT_TYPES = new Set(['pageview', 'page_duration', 'activity']);
const MAX_BODY_CHARS = 20_000;
const MAX_EVENTS = 20;
const MAX_DURATION_MS = 1_800_000; // 30 min

const text = (value, max = 200) => (typeof value === 'string' && value ? value.slice(0, max) : null);
const number = (value) => (typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : null);

export async function POST(request) {
  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return NextResponse.json({ ok: false }, { status: 413 });
    body = JSON.parse(raw);
  } catch (e) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    const records = [];

    for (const evt of (Array.isArray(body) ? body : [body]).slice(0, MAX_EVENTS)) {
      if (!evt || !EVENT_TYPES.has(evt.event_type) || !text(evt.session_id)) continue;
      const path = text(evt.path, 500);
      if (path && isAssetPath(path)) continue;

      const record = {
        type: 'visitor_tracking',
        event_type: evt.event_type,
        session_id: text(evt.session_id, 64),
        session_persisted: evt.session_persisted !== false,
        page_id: text(evt.page_id, 64),
        path,
        nav_sequence: number(evt.nav_sequence),
        referrer_path: text(evt.referrer_path, 500),
        ...describeVisitor(request.headers, {
          webdriver: evt.webdriver === true,
          interacted: evt.interacted === true,
        }),
        timestamp: new Date().toISOString(),
      };

      if (evt.event_type === 'pageview') {
        record.load_type = text(evt.load_type, 20);
        record.referrer_host = text(evt.referrer_host);
        record.utm_source = text(evt.utm_source);
        record.utm_medium = text(evt.utm_medium);
        record.utm_campaign = text(evt.utm_campaign);
      }

      if (evt.event_type === 'page_duration') {
        const ms = number(evt.duration_ms);
        if (ms === null || ms < 300 || ms > MAX_DURATION_MS) continue;
        record.duration_ms = ms;
        record.page_total_ms = number(evt.page_total_ms);
        record.scroll_depth_pct = number(evt.scroll_depth_pct);
        record.interacted = evt.interacted === true;
      }

      if (evt.event_type === 'activity') {
        record.activity_type = text(evt.activity_type, 40);
        record.activity_target = text(evt.activity_target);
      }

      records.push(record);
    }

    const stored = records.length === 0 || (await sendToAxiom(records));
    return NextResponse.json({ ok: stored }, { status: stored ? 200 : 502 });
  } catch (error) {
    console.error('Track API Error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
