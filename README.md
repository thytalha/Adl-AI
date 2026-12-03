# AdlAI — Apna Haq, Apni Zabaan Mein

AI legal **information** assistant for ordinary citizens of Pakistan. Ask in English, Urdu or Roman Urdu → AdlAI clarifies → answers in plain language with the exact provision cited → guides the next step. MVP core: **unpaid wages, eviction, harassment** — plus the full official-source corpus, Constitution explorer, judiciary router, glossary, research and evaluation layers from the team report.

Team: Abdullah Tahir (CEO), Talha Pasha (CTO), Eman Fatima (Marketing), Rabia (HR), Hamna Faisal (Legal & Compliance). Prepared for Ms. Iqra Rafiq, Formal Report Writing, FAST NUCES.

> AdlAI gives legal information, not legal advice. Maloomat hai, qanooni mashwara nahi.

## Run locally (Windows or Linux)

Requires Node 20+ (https://nodejs.org).

```
npm install
npm run dev
```

Open http://localhost:5173 . On Windows you can also double-click `run.bat` (checks Node, installs once, starts the server, opens the browser).

> **Opening `index.html` directly shows a white screen — that is expected, not a bug.** The root `index.html` is only Vite's entry template: it loads `/src/main.tsx` (TypeScript/React), which a browser cannot run without Vite transforming it. The same applies to the VS Code "Go Live" button. Use one of these instead:
>
> - **Double-click `AdlAI_Standalone.html`** — a single self-contained file (app + styles inlined) that opens straight in the browser with no server, no npm and no internet. Best for demos and USB/classroom use. Rebuild it any time with `npm run build:standalone`.
> - **Dev server:** `npm run dev` (or `run.bat`), then open http://localhost:5173 .

Tests and production build:

```
npm test
npm run build
npm run preview
```

## Offline / classroom fallback demo (tested)

If classroom internet fails, open `AdlAI_Standalone.html` by double-clicking it — the whole app and corpus are inside that one file, so no server or network is needed. (Alternative: `npm run build` then `npm run preview` → http://localhost:4173.) Demo from there (same steps as DEMO_SCRIPT.md).

## Repository

This is the source repository `thytalha/Adl-AI`. Run the app locally with `npm install` then `npm run dev` (http://localhost:5173/), or build a static copy with `npm run build` and serve the `dist` folder with any static file server.

GitHub Pages deployment is configured via `.github/workflows/deploy.yml` (builds `dist/` and deploys on every push to `main`). In the repo, Settings → Pages → Source must be **GitHub Actions** — not "Deploy from a branch", which serves the raw Vite template and shows a white screen. Note: the site address follows the account-level Pages domain of the `thytalha` account (mosamcheck.me, set for the separate Weather project), so the project-site address is `mosamcheck.me/Adl-AI/` unless the account domain changes; AdlAI itself sets no custom domain (there is no CNAME file in this repo).

## Answer modes

- **Verified-source mode (default):** retrieval + templates assembled only from verified corpus fields. No key, works offline.
- **Optional bring-your-own-key LLM:** in Ask → AI settings, paste your own OpenAI-compatible key. It is stored only in your browser (localStorage), used client-side with retrieved chunks as grounding, and falls back to verified-source mode on any failure. Never commit a key to the repository. A browser-held key is visible to anyone with access to that browser — use a low-limit key for demos.

## What's inside

- Ask: Describe → Analyse → Explain → Guide, voice input (en-PK/ur-PK), print/download answer, local history, clarity feedback export.
- Constitution: Parts I–XII, searchable index of Articles 1–280, 13 citizen-article details with official-text excerpts.
- Laws: 24-item official source registry with coverage badges. Judiciary: court hierarchy + "Which court?" router.
- Corpus: 51 provision entries (50 source-checked, 1 pending) across 23 acts/instruments — see CORPUS.md.
- Review: Hamna's verification table + in-browser 5-criteria evaluation (20 cases).
- Glossary, Help (legal aid routes), Plans (freemium), Research (report §§1–2), About (team, roadmap, limitations).

Docs: ARCHITECTURE.md (design + report-coverage table), CORPUS.md (sources & verification), EVALUATION.md (test set & results), THEME.md (slide-matched design tokens), DEMO_SCRIPT.md (2-minute demo for class).
