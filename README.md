# ESWAR — A Study in Digital Craft

A minimalist, dark cinematic developer portfolio and multidisciplinary personal brand platform featuring a procedural Three.js centerpiece, editorial typography, five flagship system studies, interactive 12-node Knowledge Graph, hackathon case studies, research ledger, market intelligence notes, startup analysis worksheet, local Markdown engineering journal, live GitHub public API integration, server-side **ASK ESWAR** AI guide, and a browser-local content studio.

## Quick Start

```bash
npm install
npm run dev
```

Run automated validation checks:

```bash
npm test
```

Build and run in production (Express server + built Vite SPA):

```bash
npm run build
npm start
```

## Deploy to GitHub Pages

This portfolio can be published as a static site with the included GitHub Actions workflow. The recommended account-site repository name is `eswar0921.github.io`; its public URL will be `https://eswar0921.github.io/`. GitHub Pages does not run the Express server, so the Ask Eswar API, contact API, and server health endpoint are unavailable on this hosting option. The contact form still provides a prepared email draft if its API request fails.

1. Create a **public**, empty GitHub repository named `eswar0921.github.io`. Do not initialize it with a README, license, or `.gitignore`.
2. From this project folder, initialize Git and push the source to its `main` branch:

   ```bash
   git init -b main
   git add .
   git commit -m "Prepare portfolio for GitHub Pages"
   git remote add origin https://github.com/eswar0921/eswar0921.github.io.git
   git push -u origin main
   ```

   `.gitignore` excludes local environment files and installed dependencies; do not publish a `.env` file or API keys.
3. In the repository on GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
4. The `Deploy portfolio to GitHub Pages` workflow builds the site, adds a fallback for client-side routes, and deploys the `dist` folder. Check the **Actions** tab; after the first successful run, visit `https://eswar0921.github.io/`.

To publish later edits, commit and push them to `main`:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Each push automatically starts a new deployment. Wait for the workflow to succeed before sharing the updated site.

## Editing Content & Local Studio

All source content is centralized inside `src/config/`:

- `personal.ts`, `social-links.ts`, `skills.ts`, `identity.ts`
- `projects.ts` — QuantPulse, NeuralOps, CodeAtlas, DataMesh, SyncSpace (with `verificationStatus`, `solution`, and `lessonsLearned`)
- `hackathons.ts`, `collaboration.ts`, `experience.ts`, `achievements.ts`
- `research.ts`, `marketJournal.ts`, `startupResearch.ts`, `lab.ts`, `roadmap.ts`, `knowledgeGraph.ts`, `journal.ts`

You can also open `/admin` for a **browser-local Content Studio** (`localStorage` backed with JSON backup export/import and reset). Because cloud database setup was declined, `/admin` changes stay strictly in your local browser and do not sync across devices or alter source files for other visitors.

## Environment Variables

Copy `.env.example` to `.env`:

- `GEMINI_API_KEY` — Server-side key used exclusively by `POST /api/ask-eswar` (Gemini Interactions API). Never exposed to the browser.
- `CONTACT_WEBHOOK_URL` — Optional server-side relay used by `POST /api/contact`. When unset, the validated form returns an honest `mailto:` draft fallback.
- `VITE_GITHUB_USERNAME` — Optional public GitHub username for live repositories, topics, forks, and public activity (15-minute `sessionStorage` cache).
- `VITE_ANALYTICS_ENDPOINT` — Optional zero-PII beacon endpoint.

## Architecture & Safeguards

- `server.ts` serves Express API routes (`/api/health`, `/api/ask-eswar`, `/api/contact`) with Zod validation, baseline security headers, honeypot anti-spam filtering, and per-IP sliding-window rate limits.
- Markdown previews inside `/journal` parse directly into safe React JSX nodes with zero `dangerouslySetInnerHTML`.
- Financial market commentary is strictly educational personal research (never investment advice, never fabricated P&L or balances).
- `ASK ESWAR` explicitly identifies itself as an automated AI portfolio guide grounded in published portfolio facts.
