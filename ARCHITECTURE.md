# AdlAI Architecture

Static single-page app: **Vite + React + TypeScript + Tailwind CSS**, HashRouter, Vite `base: "./"` so one build works at domain root and under any subpath (runs locally or from any static host). No server, no API routes, no server secrets. Everything (corpus, retrieval, evaluation) runs in the browser; the same TypeScript modules run in Node for `npm test`.

## Layers

1. **Describe** — user writes/speaks in English, Urdu or Roman Urdu (Web Speech API, en-PK/ur-PK, typed fallback).
2. **Analyse** — topic detection (`src/lib/ask.ts`): MVP topics trigger 2–3 clarifying questions (province is mandatory for wages/eviction because the law is provincial). Out-of-scope detection enforces report §1.6 exclusions (drafting, representation, outcome prediction, complex defence/family/property, trademark/IP) with referral responses.
3. **Explain** — retrieval (`src/lib/retrieval.ts`) scores every corpus entry: TF-IDF-style term weights over title/keywords/summaries with Roman-Urdu and Urdu synonym expansion and stopword filtering; threshold 3.0. Below threshold → honest "no verified source found", never a guess. Answers are assembled only from retrieved entry fields (verified-source mode) or, with a user-supplied key, by an OpenAI-compatible LLM constrained to the retrieved chunks with fallback to templates.
4. **Guide** — steps, documents checklist, forum/court, risk banner (harassment, threats, arrest, imminent eviction → licensed-lawyer/legal-aid referral), disclaimer on every answer: "Maloomat hai, qanooni mashwara nahi."

## Trust & review layers

- Citations: every answer card shows act, provision, version date, verification status and an official-source link.
- Safeguards (§3.6): first-visit consent + disclaimer modal, no accounts, no server storage; history/feedback/consent/BYOK key in browser localStorage only, clear-history button.
- Review (§3.3/§3.5): legal checking is independent from software. Hamna Faisal's Review page lists every entry with status, records approve/flag decisions (exportable JSON), and runs the 5-criteria evaluation in-browser.

## Corpus architecture (tiered, honest coverage)

- **Tier 1 bundled:** Constitution index (Articles 1–280 headings from the official Contents, MoLaw 13th Edition) + 13 citizen-article details with official-text excerpts; judiciary structure/router content.
- **Tier 2 provision entries:** 51 section/article-chunked entries across 23 acts/instruments, each with act, section, trilingual summaries, steps, documents, official URL, version date, verification status (50 source-checked, 1 pending — KP/Balochistan eviction, no section numbers claimed).
- **Tier 3 registry:** 24 official texts catalogued on #/laws with coverage badges (provision entries vs registry link). Where a full text is only linked, the app says so. See CORPUS.md.

Retrieval index is built in-memory at load from the bundled data (initial JS 350 KB, 113 KB gzip; corpus data ≈122 KB source). Upgrade path: build-time inverted index + per-act lazy shards, then vector embeddings (e.g. multilingual sentence embeddings with an in-browser index) behind the same `retrieve()` interface — documented, not required for v1.

## Report-coverage table

| Report element | App feature | Route / file |
|---|---|---|
| §3.2 four-step workflow, Figure 1 | Visible Describe→Analyse→Explain→Guide stages; Figure 1 recreated in CSS | #/ chat; #/about (About.tsx) |
| §3.2.1 RAG | Retrieve-then-explain; provision + source + official link; no-source honesty | src/lib/retrieval.ts, ask.ts |
| §3.2.2 language handling | EN/Urdu(RTL)/Roman input & answers; glossary route + inline term highlights | #/glossary; Home.tsx |
| §3.3 knowledge base | Section-chunked entries: act, section, version date, official URL, status; Review = Hamna's layer | src/data/*.ts; #/review |
| §3.4 target users | Employee/Tenant/Student/Small business persona cards pre-fill scenarios | #/ (Home.tsx) |
| §3.4 business model | Freemium Plans, Eman Fatima named owner, "pilot pricing to be announced", validation note | #/plans |
| §3.5 + Table 3 + Appendix A evaluation | 3 stages, 5 criteria, pass rule, 20-case test set (Appendix A verbatim + vague trilingual cases), clarity feedback export | #/review; src/lib/evaluate.ts |
| §3.6 safeguards | Consent modal, disclaimer every answer, high-risk referral, data minimisation, clear history | App.tsx; ask.ts |
| §1.6 exclusions | Out-of-scope categories with referral responses, tested | ask.ts; EVALUATION.md |
| §3.1 + Table 2 team | 5 members, verbatim roles, tagline, prepared-for line | #/about |
| §§1–2 research | 361/~65% Swat finding [2], Table 1 summary, IEEE [1]–[5], competitors with no-claims note | #/research |
| §4.3–4.5 limitations & future | Honest limitations, MVP→Pilot→Expand roadmap, voice now + regional-language voice roadmap | #/about |
| Knowledge-base expansion (Talha 2026-12-03) | Constitution explorer, laws registry, judiciary router | #/constitution, #/laws, #/judiciary |

## Limitations

Retrieval is keyword/TF-IDF (explainable, offline) — semantic queries far from corpus wording can miss; corpus is provision-level, not every gazette bundled; provincial coverage is deepest for Punjab/Sindh; Urdu summaries for non-MVP entries fall back to the verified English summary with a label; BYOK keys live in the user's browser (documented caveat); the 27th Amendment Federal Constitutional Court position is flagged for Hamna's re-verification.
