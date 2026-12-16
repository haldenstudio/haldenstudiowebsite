# Security Architecture — Halden Studio

## Frontend & Build Security

- Zero secrets in client code or `NEXT_PUBLIC_*` environment variables.
- Self-hosted Google Fonts (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`) via `next/font/google` so no third-party font CDNs are contacted at runtime.
- Safe React text rendering everywhere; Schema.org JSON-LD escapes `<` characters before serialization.
- `referrerPolicy="no-referrer"` applied on `<img>` tags with fallback UI containers.

## Contact Endpoint Safeguards (`/api/contact`)

- **Method & Media Type Enforcement**: Only `POST` with `Content-Type: application/json` is accepted (`405` / `415` otherwise).
- **Payload Bounds**: Enforces a 16 KB body limit (`413`) and per-field character limits.
- **Input & Header Sanitization**: Validates email syntax, strips control characters, rejects `\r`, `\n`, `%0a`, `%0d`, commas, and semicolons to prevent email header injection, and HTML-escapes all fields in email bodies.
- **Spam Prevention**: Includes a hidden `website` honeypot field, sliding-window IP rate limiting (5 requests / 10 minutes), and server-side Cloudflare Turnstile verification (`TURNSTILE_SECRET_KEY`).
- **Generic Public Errors**: Internal errors and credentials are never returned in HTTP responses.

## HTTP Security Headers (`public/_headers`)

Configured for Cloudflare Pages:
- `Content-Security-Policy` restricting scripts, frames, and connections to `'self'` and `https://challenges.cloudflare.com`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
