# Architecture — Halden Studio Phase 1 Website

## Overview

Phase 1 delivers the public-facing official website for Halden Studio using a static-first Next.js App Router architecture paired with a serverless Cloudflare Pages Function for contact inquiry processing.

## Repository Layout Adaptation

The repository started as a single-project root (`Halden-Studio-Website`) containing only `README.md`. Rather than introducing nested workspace overhead unnecessarily, the Next.js application, Cloudflare Pages Functions (`functions/api/contact.ts`), tests (`tests/`), and documentation (`docs/`) are organized cleanly at the repository root while preserving full compatibility with Cloudflare Pages and future monorepo extraction into `apps/halden-public-site` if needed.

## Separation of Concerns

- `src/app/` — App Router pages (`/` Home, `/about`, `/services`, `/portfolio`, `/process`, `/contact`, `/privacy`), root layout, `sitemap.ts`, and `robots.ts`.
- `src/components/` — Reusable UI modules (`layout/`, `home/`, `portfolio/`, `contact/`, `shared/`).
- `src/config/` — Centralized brand identity (`site.ts`) and navigation (`navigation.ts`).
- `src/data/` — Editable structured content (`services.ts`, `projects.ts`, `process.ts`).
- `src/lib/` — Shared validation (`validation.ts`), server-side contact processing (`contact-service.ts`), and utilities (`utils.ts`).
- `src/types/` — Shared TypeScript interfaces.
- `functions/api/contact.ts` — Cloudflare Pages Function handling `POST /api/contact`.
- `dev-server.ts` — Local development server running Next.js on `0.0.0.0:3000` and delegating `/api/contact` to the shared contact handler.

## Static Export Strategy

`next.config.ts` sets `output: 'export'` and `images: { unoptimized: true }`, generating a static site bundle in `out/`. Dynamic inquiry handling executes strictly server-side inside `functions/api/contact.ts` on Cloudflare Pages.
