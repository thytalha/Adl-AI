# AdlAI Demo Script — showing the app to Miss (≤2 minutes)

Context: Talha presents Prototype (Option 1 slides 8–10). This script links the slides to the live app. Live link: the local app at http://localhost:5173/ — fallback if classroom internet fails: `npm run build` then `npm run preview` (start it before class).

## Opening (15 seconds)
"Miss, slides 8 to 10 showed our prototype design. This is that prototype, built and running. AdlAI — Apna Haq, Apni Zabaan Mein — helps an ordinary citizen ask a legal problem in their own words, and it answers only from verified law, with the source cited."

## Demo clicks (90 seconds) — never type live, use the chips
1. **Ask:** Click the chip **"Salary nahi mili (Roman Urdu)"**. Say: "A worker types in Roman Urdu: *Meri salary 2 mahinay se nahi mili.*" (Ask = Describe.)
2. **Clarify:** Click **Punjab → Some → 2 months**. Say: "AdlAI does not guess. It asks three follow-ups first — including the province, because wage law is provincial." (Clarify = Analyse.)
3. **Answer:** Click **Get cited answer**. Point at the citation cards. Say: "The answer cites the Payment of Wages Act 1936, Sections 5 and 15, with the official source link and version date — and the disclaimer: *Maloomat hai, qanooni mashwara nahi.*" (Answer = Explain.)
4. **Act:** Scroll to Guide steps + documents. Say: "Then it guides: the complaint route and the documents to carry." (Act = Guide.)
5. **More than MVP:** Click **Constitution → Art. 25**, then **Judiciary**. Say: "Beyond the MVP, the full Constitution index and a which-court router are built in — every route still cites official sources."

## If Miss asks
- **"How is this different from ChatGPT?"** — Show, don't argue: ask something outside the corpus (type "trademark") → AdlAI refuses to invent and says no verified source was found. "ChatGPT answers from memory; AdlAI retrieves verified text first, cites it, and says so when it cannot."
- **"How do you know it's correct?"** — Open **Review** → Run in-browser evaluation. "Twenty test cases, five criteria from our report — retrieval, answer accuracy, clarity, language handling, safe referral — all passing live. Hamna, our Legal & Compliance lead, verifies every source independently of the software."

## Closing (15 seconds)
"AdlAI's MVP covers unpaid wages, eviction and harassment; the platform is live at localhost:5173, and our next step is pilot testing with real users. Thank you, Miss."
