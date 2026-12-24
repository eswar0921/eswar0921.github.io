# ESWAR — Deployment & Operations Guide

## Build & Start Commands
- **Development**: `npm run dev` (runs `tsx server.ts` with Vite middleware on port `3000`).
- **Type Check**: `npx tsc --noEmit`.
- **Automated Checks**: `npx tsx tests/validation.test.ts`.
- **Production Build**: `npm run build` (runs `vite build` for `dist/` and `esbuild server.ts` for `server.js`).
- **Production Start**: `NODE_ENV=production node server.js`.

## Environment Variables
Define these exclusively on the server (never prefix private keys with `VITE_`):
- `GEMINI_API_KEY` *(optional)* — enables `POST /api/ask-eswar` server-side Gemini guide.
- `CONTACT_WEBHOOK_URL` *(optional)* — enables remote email relay in `POST /api/contact`. When unset, the form validates server-side and returns an honest `mailto:` draft fallback.
- `VITE_GITHUB_USERNAME` *(optional, public)* — populates live public GitHub repositories in the GitHub section.
- `PORT` *(optional, defaults to `3000`)*.

## Production Health & Feeds
- `GET /api/health` — verify uptime, environment, and server key availability booleans.
- `GET /changelog.xml` — public RSS 2.0 release feed mirrored from `/changelog`.
- `/sitemap.xml` — lists public indexable routes only (excludes `/vault` and `/admin`).

## GitHub Pages (Static Hosting)
- Create a public `eswar0921.github.io` repository and push this project to its `main` branch.
- Set the repository's **Settings → Pages** source to **GitHub Actions**. The `.github/workflows/deploy.yml` workflow builds and deploys `dist/` on each push to `main`; it also publishes `404.html` so React Router routes can load directly.
- The public URL is `https://eswar0921.github.io/`. GitHub Pages does not run Express, so `/api/health`, `/api/ask-eswar`, `/api/contact`, and the server-generated `/changelog.xml` feed require a separate backend. The contact form offers a prepared email draft when its request fails.

## Backup & Recovery
- Export local studio overrides regularly via `/admin` → **Backup** → **Export JSON backup**.
- Export encrypted vault envelopes via `/vault` → **Export Backup**. Keep your passphrase separately; lost passphrases cannot be recovered because encryption happens solely in the browser.
- If a multi-device cloud database or authenticated admin role is required later, connect a hosted backend (such as Firebase Firestore or Cloud SQL) and migrate the `localCmsStore` and `cryptoVault` layers.
