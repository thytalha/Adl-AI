# Corpus build scripts
The corpus in src/data/*.ts was compiled manually from official sources on 2026-12-03 (see CORPUS.md for the source list and pipeline: official URL -> provision chunk -> entry). To update an entry: open its source_url, verify the section text, edit the entry, set version_date to the amendment/access date, then run npm test (corpus integrity + evaluation must stay green) and record Hamna's decision on the Review page.

# Tests
- `npm test` — logic tests (scripts/test.ts): evaluation, retrieval, language handling, persona/chip language regression, clarify completeness, BYOK fallback, storage corruption, URL well-formedness.
- `npm run test:ui` — DOM click-tests (scripts/ui-test.ts, jsdom): mounts the real App and exercises every button/select/input/download across all 11 routes.
- `npm run test:browser` — real-browser smoke test (scripts/browser-smoke.mjs, Playwright/Chromium): console errors on all routes, persona flow, Urdu RTL, 375px mobile overflow, standalone file:// open. Run `npm run build:standalone` first.
- `npm run build:standalone` — production build + single-file AdlAI_Standalone.html (scripts/make-standalone.mjs).
- `node scripts/make-icons.mjs` — local-only tooling: regenerates the PWA icons in public/icons/ (192/512 PNGs) by screenshotting an inline SVG logo page with playwright-core. Run manually after changing the logo mark; the PNGs are committed as plain files.
