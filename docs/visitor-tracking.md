# Visitor tracking

Visits are stored in the Axiom dataset `embratechiplog` (preview deployments use `embratechiplog-preview`).

| Event (`event_type`) | Sent by | When |
|---|---|---|
| `page_request` | `middleware.js` | A browser opens a page. Recorded even if scripts, cookies or `/api/track` are blocked. Not sent for in-site navigation, prefetches, or tabs restored from the browser's cache. |
| `pageview` | `components/DurationTracker.jsx` | A page is actually seen, including in-site navigation, restored tabs, and returning to a tab after 30+ minutes. |
| `page_duration` | same | The page is hidden or left. |
| `activity` | same | A contact link, external link or form is used. |

**Count visits with `pageview`.** Use `page_request` to find visits whose browser blocked the script.

## Main fields

- `visitor_type`: `human`, `bot`, or `suspected_bot` (a normal-looking browser in a data-center town such as Ashburn or Falkenstein, with no tap, key press or scroll; the list is in `lib/tracking.js`). `bot_reason` says why. `is_bot` is true only for `bot`.
- `is_internal`: the visit came from an address in `INTERNAL_IPS`. Mobile data won't match.
- `session_id`: one visit; ends after 30 minutes without activity. `session_persisted: false` means the browser blocks cookies, so each page view has its own ID.
- `page_id`: one page view. Ties its `pageview`, `page_duration` and `activity` events together.
- `duration_ms`: visible time **since the last `page_duration`** for that `page_id`. Add them up for the total (`page_total_ms` is the running total).
- `scroll_depth_pct`, `interacted`: on `page_duration`.
- `load_type` on `pageview`: `load`, `reload`, `back_forward`, `spa` (in-site link), `resume` (back to an open tab after 30+ minutes).
- `referrer_host`, `utm_source`, `utm_medium`, `utm_campaign`: where the visit came from.
- `activity_type`: `phone_click`, `whatsapp_click`, `email_click`, `cta_click`, `outbound_click`, `form_start`, `form_submit`. Typed content is never recorded.
- `ip_address` is shortened (last part removed), as the privacy policy says. `country`, `region` and `city` come from Vercel.

If you add a field that describes visitors, update section 2 of `app/privacy/page.jsx` too.

## Useful queries

Human visits, one row each:

```
['embratechiplog']
| where visitor_type == 'human' and event_type in ('pageview', 'page_duration', 'activity')
| summarize started=min(_time), pages=countif(event_type == 'pageview'), seconds=sum(duration_ms)/1000, actions=countif(event_type == 'activity'), city=take_any(city), country=take_any(country), device=take_any(device_type) by session_id
| order by started desc
```

Average time per page view:

```
['embratechiplog']
| where event_type == 'page_duration'
| summarize ms=sum(duration_ms) by page_id, path
| summarize avg_seconds=avg(ms)/1000, views=count() by path
```

## Failures

If Axiom refuses or misses a write, Vercel's runtime logs show `Visitor tracking: ...` and `/api/track` answers 502.
