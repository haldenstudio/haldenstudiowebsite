# Cloudflare Pages Deployment Guide

## Build & Output Settings

- **Framework preset**: Next.js (Static HTML Export)
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Functions directory**: `functions/` (detected automatically by Cloudflare Pages)

## Environment Variables

Configure these in **Cloudflare Pages > Settings > Environment Variables**:

### Public Variables (Safe in static bundle)
- `NEXT_PUBLIC_SITE_URL` — Production canonical URL (e.g. `https://haldenstudio.com`)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — Cloudflare Turnstile public site key

### Encrypted Server-Side Secrets (Pages Functions only)
- `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile secret key
- `RESEND_API_KEY` — Resend API key for transactional inquiry delivery
- `CONTACT_DESTINATION_EMAIL` — Destination inbox (e.g. `haldenstudio.akh@gmail.com`)
- `CONTACT_FROM_EMAIL` — Verified Resend sender address (e.g. `inquiries@haldenstudio.com`)

## Email Delivery Checklist (Resend + Gmail)

1. Verify your sending domain in Resend (SPF, DKIM, and DMARC DNS records).
2. Set `CONTACT_FROM_EMAIL` to an address on that verified domain.
3. Set `CONTACT_DESTINATION_EMAIL` to your dedicated Halden Studio Gmail inbox.
4. Confirm `reply_to` is set to the visitor's submitted email (already handled in `src/lib/contact-service.ts`).

## Optional Cloudflare D1 Lead Storage

To store inquiries in Cloudflare D1 separately from email delivery:
1. Create a D1 database (`wrangler d1 create halden_leads`) and uncomment the `[[d1_databases]]` binding in `wrangler.toml`.
2. Create the table:
```sql
CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  service_interest TEXT NOT NULL,
  budget_range TEXT,
  timeline TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);
```
