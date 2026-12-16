# Halden Studio — Official Website (Phase 1)

Public-facing website for Halden Studio, built with Next.js App Router (static export), TypeScript, Tailwind CSS, and Cloudflare Pages Functions.

## Local Development

```bash
npm install
npm run dev
```

Runs Next.js on `http://0.0.0.0:3000` with local `/api/contact` support via `dev-server.ts`.

## Verification Commands

- `npm run typecheck` — TypeScript strict validation (`tsc --noEmit`)
- `npm run lint` — ESLint checks (`eslint .`)
- `npm test` — Unit tests for validation, security checks, and contact API (`tsx --test tests/*.test.ts`)
- `npm run build` — Static production export (`next build` -> `out/`)

## Documentation

- `docs/architecture.md` — Application structure and static-export architecture
- `docs/security.md` — Input validation, Turnstile, rate limiting, and CSP headers
- `docs/deployment.md` — Cloudflare Pages, Resend, and optional D1 setup
- `docs/future-roadmap.md` — Planned post-Phase 1 platform phases