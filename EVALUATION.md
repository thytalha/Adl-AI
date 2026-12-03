# AdlAI Evaluation

Three stages (report §3.5): 1) verify texts against official sources, 2) build the MVP on the verified corpus, 3) test with realistic questions and improve.

Five criteria (Table 3): Retrieval accuracy · Answer accuracy · Clarity · Language handling · Safe referral. Pass rule: right provision cited + no unsupported claims + sensible next step.

## Test set (20 cases, `src/lib/evaluate.ts`, run in-browser on #/review and via `npm test`)

Appendix A verbatim: A1 Unpaid salary (EN); A2 Unfair eviction — "Mera landlord bina notice ke ghar khali karwa raha hai."; A3 Workplace harassment. Expanded cases: exact Roman wages example, vague wages, Urdu wages, eviction EN (province clarify), Sindh eviction, Urdu eviction, Roman harassment, vague harassment, Article 25 rights, out-of-scope trademark, court-drafting exclusion, outcome-prediction exclusion, criminal-arrest information, family maintenance, cyber stalking, Article 199 writ, Sindh wages bank-payment.

## Results (2026-12-03, actual runs)

- In-browser evaluation: **20/20 passed** (Retrieval 5/5, Answer accuracy 3/3, Clarity 2/2, Language handling 4/4, Safe referral 6/6).
- `npm test`: **45/45 passed** — the 20 evaluation cases plus corpus integrity 51/51 (official-domain URL + version date + status on every entry), Constitution index 1–280 with spot articles 9/10A/14/19/25/199/184, retrieval top-hits (wages, eviction, FIR CrPC s.154, bail s.496, maintenance, PECA, writ 199, Article 25), eviction province clarify, harassment high-risk referral, drafting exclusion, no-source fallback with zero citations, Roman disclaimer line, glossary FIR/bail/notice, registry coverage.
- Build: `npm run build` clean; dist JS 350 KB (113 KB gzip). Demo paths exercised from the Pages-subpath build on desktop (1400×900) and mobile (390×844) viewports with zero console errors.

Per-answer clarity feedback (helpful / not clear) is stored locally in the app and exportable as JSON for pilot user testing. Run `npm test` before sharing a build; all 45 checks must pass.
