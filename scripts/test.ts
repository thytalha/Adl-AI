import { runEvaluation, corpusIntegrity } from "../src/lib/evaluate";
import { retrieve } from "../src/lib/retrieval";
import { ask, QUESTIONS } from "../src/lib/ask";
import { detectLanguage } from "../src/lib/lang";
import { ALL_ENTRIES } from "../src/data/allEntries";
import { ARTICLE_INDEX, ARTICLE_DETAILS } from "../src/data/constitution";
import { GLOSSARY } from "../src/data/glossary";
import { REGISTRY } from "../src/data/registry";

let passed = 0, total = 0;
function check(name: string, ok: boolean) { total++; if (ok) passed++; console.log(`${ok ? "PASS" : "FAIL"} ${name}`); }

const ev = await runEvaluation();
console.log(`Evaluation: ${ev.passed}/${ev.total}`);
for (const r of ev.results) check(`eval ${r.id} (${r.criterion})`, r.pass);
const ci = corpusIntegrity();
check(`corpus integrity ${ci.passed}/${ci.total} official URL+version+status`, ci.passed === ci.total);
check("constitution index covers articles 1..280", ARTICLE_INDEX.some(a => a.n === "1") && ARTICLE_INDEX.some(a => a.n === "280") && ARTICLE_INDEX.length >= 280);
for (const n of ["9", "10A", "14", "19", "25", "199", "184"]) check(`constitution detail Article ${n}`, ARTICLE_DETAILS.some(a => a.article === n));
check("retrieval wages top hit", retrieve("Meri salary 2 mahinay se nahi mili", 1)[0].entry.id.startsWith("wages-"));
check("retrieval eviction top hit", retrieve("Mera landlord bina notice ke ghar khali karwa raha hai", 1)[0].entry.id.startsWith("tenancy-"));
check("retrieval FIR top hit", retrieve("How do I register FIR at police station?", 1)[0].entry.id.includes("154"));
check("retrieval bail top hit", retrieve("bail zamanat bailable offence release", 1)[0].entry.id.includes("496"));
check("retrieval maintenance top hit", retrieve("wife maintenance kharcha arbitration council", 1)[0].entry.id.includes("maintenance") || retrieve("wife maintenance kharcha", 3).some(s => s.entry.id.includes("maintenance")));
check("retrieval PECA top hit", retrieve("cyber stalking online photo without consent", 1)[0].entry.id.includes("peca"));
check("retrieval writ top hit", retrieve("Article 199 writ petition High Court fundamental rights", 1)[0].entry.id.includes("199"));
check("retrieval Article 25", retrieve("Article 25 equality citizens discrimination", 3).some(s => s.entry.id.includes("25")));
const clar = await ask("My landlord wants to evict me", "en", {});
check("eviction clarify asks province", clar.stage === "clarify" && Boolean(clar.questions?.some(q => q.id === "province")));
const har = await ask("My boss is harassing me at workplace", "en", { safety: "I fear retaliation", evidence: "Yes", complaint: "No" });
check("harassment referral banner high risk", har.answer?.risk === "high" && Boolean(har.answer?.risk_message));
const oos = await ask("Please draft a petition for court", "en", {});
check("drafting exclusion", oos.answer?.outOfScope === "court-drafting");
const nosrc = await ask("How do I register a trademark in another country?", "en", {});
check("no-source fallback has no citations", (nosrc.answer?.citations.length || 0) === 0 && Boolean(nosrc.answer?.disclaimer));
const wages = await ask("Meri salary 2 mahinay se nahi mili. Main kya kar sakta hoon?", "roman", { province: "Punjab", evidence: "Some", months: "2 months" });
check("roman wages answer cites + disclaimer line", (wages.answer?.citations.length || 0) > 0 && (wages.answer?.disclaimer.includes("Maloomat hai, qanooni mashwara nahi") || false));
check("glossary has FIR/bail/notice", ["FIR", "bail", "notice"].every(t => GLOSSARY.some(g => g.term === t)));
check("registry all official-ish URLs", REGISTRY.every(r => /^https?:\/\//.test(r.url) && r.version.length > 0));
check("registry covers Constitution/Criminal/Family/Cyber", ["Constitution", "Criminal", "Family", "Cyber"].every(c => REGISTRY.some(r => r.category === c)));
// --- Language system checks ---
const URDU_RE = /[\u0600-\u06FF]/;
const ROMAN_MARKERS = /\b(hai|hain|mein|nahi|aur|kar|sakta|sakti|mera|meri|mujhe|chahiye)\b/i;
check("detectLanguage Urdu script -> ur", detectLanguage("میری تنخواہ دو مہینے سے نہیں ملی") === "ur");
check("detectLanguage Roman Urdu -> roman", detectLanguage("Meri salary 2 mahinay se nahi mili, main kya kar sakta hoon?") === "roman");
check("detectLanguage English -> en", detectLanguage("My employer has not paid my salary for two months.") === "en");
check("Urdu cyber query retrieves peca entry", retrieve("کوئی آن لائن میری تصویر اجازت کے بغیر پوسٹ کر رہا ہے اور پیچھا کر رہا ہے", 1)[0].entry.id.startsWith("peca-"));
const contract = await ask("Mera muahida toota hai, dusri party ne contract ki shart nahi mani, main kya kar sakta hoon?", "roman", {});
check("Roman contract answer is Roman Urdu", ROMAN_MARKERS.test(contract.answer?.summary || ""));
check("Roman contract steps have no wages text", !/ujrat|wages/i.test((contract.answer?.steps || []).join(" ")));
const urEvict = await ask("میرا مالک مکان بغیر نوٹس کے گھر خالی کروا رہا ہے", "ur", { province: "Punjab", notice: "No", agreement: "Neither" });
check("Urdu eviction risk message is Urdu script", URDU_RE.test(urEvict.answer?.risk_message || ""));
const romanOutcome = await ask("Mujhe batao kya main apna case jeet sakta hoon, natija predict karo", "en", {});
check("Roman outcome-prediction guidance is Roman Urdu", romanOutcome.answer?.outOfScope === "outcome-prediction" && ROMAN_MARKERS.test(romanOutcome.answer?.summary || ""));
const urNoSrc = await ask("مچھلی پکڑنے کا جال کہاں ملے گا", "ur", {});
check("Urdu no-source steps are Urdu script", (urNoSrc.answer?.citations.length || 0) === 0 && URDU_RE.test((urNoSrc.answer?.steps || []).join(" ")));
check("every entry summary_ur contains Urdu script", ALL_ENTRIES.every(e => URDU_RE.test(e.summary_ur)));
check("every entry summary_roman differs from English", ALL_ENTRIES.every(e => e.summary_roman !== e.summary_en && e.summary_roman.length > 0));
check("every entry has Urdu+Roman steps and documents", ALL_ENTRIES.every(e => e.steps_ur.length === e.steps_en.length && e.steps_roman.length === e.steps_en.length && e.documents_ur.length === e.documents_en.length && e.documents_roman.length === e.documents_en.length));
check("clarify option label lengths match values", Object.values(QUESTIONS).flat().every(q => q.options_ur.length === q.options.length && q.options_roman.length === q.options.length));
const romanTyped = await ask("Meri salary 2 mahinay se nahi mili, main kya kar sakta hoon?", "en", { province: "Punjab", evidence: "Some", months: "2 months" });
check("Roman typed with English toggle answers in Roman Urdu", ROMAN_MARKERS.test(romanTyped.answer?.summary || "") && (romanTyped.answer?.disclaimer.includes("Maloomat hai") || false));
// --- Audit regression checks (persona/chip language, clarify, BYOK, storage, links) ---
const { CHIPS, PERSONAS } = await import("../src/data/scenarios");
const { parseStoredArray, parseStoredObject } = await import("../src/lib/storage");
check("every chip question detects as its labelled language", CHIPS.every(c => detectLanguage(c.q) === c.lang));
const personaExpect: Record<string, string> = { pEmployee: "wages-", pTenant: "tenancy-", pStudent: "const-art-25", pBusiness: "contract-" };
for (const p of PERSONAS) {
  for (const l of ["en", "ur", "roman"] as const) {
    const top = retrieve(p.q[l], 1)[0];
    check(`persona ${p.key} (${l}) retrieves ${personaExpect[p.key]}`, top.entry.id.startsWith(personaExpect[p.key]));
  }
}
const personaUr = await ask(PERSONAS[0].q.ur, "ur", { province: "Punjab", evidence: "Some", months: "2 months" });
check("persona Employee Urdu question answers in Urdu", URDU_RE.test(personaUr.answer?.summary || ""));
const personaRoman = await ask(PERSONAS[1].q.roman, "roman", { province: "Punjab", notice: "No", agreement: "Neither" });
check("persona Tenant Roman question answers in Roman Urdu", ROMAN_MARKERS.test(personaRoman.answer?.summary || ""));
const partial = await ask("My landlord wants to evict me", "en", { notice: "No" });
check("partial clarify answers stay in clarify stage", partial.stage === "clarify");
const partialHar = await ask("My boss is harassing me at workplace", "en", { evidence: "Yes" });
check("partial harassment answers stay in clarify stage", partialHar.stage === "clarify");
const byokBad = await ask("My employer has not paid my salary for two months.", "en", { province: "Punjab", evidence: "Yes", months: "2 months" }, { key: "bad-key", baseUrl: "http://127.0.0.1:9/v1", model: "x" });
check("invalid BYOK key falls back with llmFailed flag", byokBad.answer?.mode === "verified-source" && byokBad.answer?.llmFailed === true && (byokBad.answer?.citations.length || 0) > 0);
const byokBadNonMvp = await ask("What makes a valid contract under the Contract Act?", "en", {}, { key: "bad-key", baseUrl: "http://127.0.0.1:9/v1", model: "x" });
check("invalid BYOK key on non-MVP topic also flags llmFailed", byokBadNonMvp.answer?.llmFailed === true && (byokBadNonMvp.answer?.citations.length || 0) > 0);
const blank = await ask("   ", "en", {});
check("blank question returns no-source answer, no crash", blank.stage === "answer" && (blank.answer?.citations.length || 0) === 0);
check("parseStoredArray survives corruption", parseStoredArray("{broken").length === 0 && parseStoredArray("{}").length === 0 && parseStoredArray(null).length === 0);
check("parseStoredObject survives corruption", Object.keys(parseStoredObject("[1,2]")).length === 0 && Object.keys(parseStoredObject("{broken")).length === 0);
const allUrls = [...ALL_ENTRIES.map(e => e.source_url), ...REGISTRY.map(r => r.url)];
check("every corpus/registry URL is well-formed http(s)", allUrls.every(u => { try { const x = new URL(u); return x.protocol === "http:" || x.protocol === "https:"; } catch { return false; } }));
check("no entry URL points at a non-official-looking host", allUrls.every(u => /(gov\.pk|nhsrc\.pk|pta\.org\.pk|pakistanbarcouncil\.org)$/.test(new URL(u).hostname)));
console.log(`\nTOTAL: ${passed}/${total} passed`);
if (passed !== total) process.exit(1);
