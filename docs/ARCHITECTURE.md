# ESWAR — System Architecture

## Overview
ESWAR is a full-stack React + TypeScript + Vite SPA served by an Express server (`server.ts`). It pairs an editorial dark monochrome 3D experience (`Three.js`) with structured engineering case studies, an interactive knowledge graph, a server-side Gemini AI portfolio guide (`ASK ESWAR`), and a local-first digital ecosystem.

## Runtime Layers
1. **Frontend Shell (`src/App.tsx`)**
   - Wrapped in a monochrome React `ErrorBoundary` for runtime recovery.
   - `HomePage` loads eagerly; secondary and specialized routes use `React.lazy` + `Suspense`.
   - Centralized English (`en`) and Telugu (`te`) UI dictionary via `src/lib/i18n.ts` using `Intl` date/number formatting and `Noto Sans Telugu`.
2. **Express Backend (`server.ts`)**
   - `GET /api/health` — returns server status, uptime seconds, environment mode, and booleans for optional integrations (`GEMINI_API_KEY`, `CONTACT_WEBHOOK_URL`) without leaking secret values.
   - `GET /changelog.xml` — dynamically renders an XML-escaped RSS 2.0 feed from pure `src/config/changelog.ts`.
   - `POST /api/ask-eswar` — rate-limited, Zod-validated endpoint calling the Gemini Interactions API (`gemini-helium`) with `store: false`, grounded solely in `src/lib/portfolioKnowledge.ts`.
   - `POST /api/contact` — rate-limited, Zod-validated intake with silent honeypot field and honest `mailto:` fallback when no webhook relay is configured.
3. **Observability (`src/lib/webVitals.ts`, `/insights`)**
   - Uses native `PerformanceObserver` in the browser to measure real `LCP`, `INP`, and `CLS` in memory only — no remote telemetry, no fabricated defaults.
4. **Trust & Honesty Boundaries**
   - **Testimonials (`src/config/recommendations.ts`)**: empty by default; rendered only when both `approved === true` and `permissionGranted === true`.
   - **Metrics (`src/config/metrics.ts`)**: empty by default; rendered only when value, unit, date, method, environment, and project name are documented.
   - **Digital Business Card (`/card`)**: offline QR code (`qrcode`) and RFC-safe `.vcf` generation (`src/lib/vcard.ts`).

## Privacy & Storage Separation
Cloud database provisioning (Firebase) was intentionally declined, so editable records remain local to the visitor's browser:
- Public/draft workspace records live in `localStorage` under `eswar_portfolio_local_studio_v1` with JSON export/import backup inside `/admin`.
- The **Personal Data Vault (`/vault`)** uses a separate storage key (`eswar_encrypted_vault_v1`) encrypted client-side with the Web Crypto API (`PBKDF2-SHA256` 250,000 iterations → `AES-GCM-256`, random 16-byte salt & 12-byte IV). It is marked `noindex, nofollow` and strictly excluded from `sitemap.xml`, `ASK ESWAR`, analytics, and public routes.
