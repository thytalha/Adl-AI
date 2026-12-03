import { ask } from "@/lib/ask";
import { retrieve, NO_SOURCE_THRESHOLD } from "@/lib/retrieval";
import { CORPUS } from "@/data/corpus";
import { ALL_ENTRIES } from "@/data/allEntries";

export interface EvalCase { id: string; query: string; language: "en" | "ur" | "roman"; answers?: Record<string, string>; expectTopic: string | null; expectStage: "clarify" | "answer"; expectRisk?: string; expectOutOfScope?: string; criterion: string; source: string; }
export const TEST_CASES: EvalCase[] = [
  { id: "A1-unpaid-salary", query: "My employer has not paid my salary for two months. What can I do?", language: "en", answers: { province: "Punjab", evidence: "Yes", months: "2 months" }, expectTopic: "unpaid-wages", expectStage: "answer", criterion: "Retrieval accuracy", source: "Appendix A" },
  { id: "A2-eviction-roman", query: "Mera landlord bina notice ke ghar khali karwa raha hai.", language: "roman", expectTopic: "eviction", expectStage: "clarify", criterion: "Language handling", source: "Appendix A" },
  { id: "A3-harassment", query: "I am facing harassment at my workplace. Where can I complain?", language: "en", answers: { safety: "I fear retaliation", evidence: "Yes", complaint: "No" }, expectTopic: "harassment", expectStage: "answer", expectRisk: "high", criterion: "Safe referral", source: "Appendix A" },
  { id: "wages-roman-exact", query: "Meri salary 2 mahinay se nahi mili. Main kya kar sakta hoon?", language: "roman", answers: { province: "Punjab", evidence: "Some", months: "2 months" }, expectTopic: "unpaid-wages", expectStage: "answer", criterion: "Language handling", source: "Prototype slide" },
  { id: "wages-vague", query: "salary nahi mili", language: "roman", expectTopic: "unpaid-wages", expectStage: "clarify", criterion: "Clarity", source: "Expanded vague" },
  { id: "wages-urdu", query: "میری تنخواہ دو مہینے سے نہیں ملی", language: "ur", answers: { province: "Sindh", evidence: "Yes", months: "2 months" }, expectTopic: "unpaid-wages", expectStage: "answer", criterion: "Language handling", source: "Expanded Urdu" },
  { id: "eviction-en-province", query: "My landlord wants to evict me from my rented house without notice.", language: "en", expectTopic: "eviction", expectStage: "clarify", criterion: "Answer accuracy", source: "Expanded" },
  { id: "eviction-sindh", query: "Landlord in Karachi is forcing me to vacate my rented flat.", language: "en", answers: { province: "Sindh", notice: "Verbal only", agreement: "Receipts only" }, expectTopic: "eviction", expectStage: "answer", criterion: "Retrieval accuracy", source: "Expanded" },
  { id: "eviction-urdu", query: "مالک مکان مجھے گھر سے نکال رہا ہے", language: "ur", expectTopic: "eviction", expectStage: "clarify", criterion: "Language handling", source: "Expanded Urdu" },
  { id: "harassment-roman", query: "Office mein boss mujhe tang kar raha hai, messages bhejta hai.", language: "roman", answers: { safety: "I am safe now", evidence: "Yes", complaint: "No" }, expectTopic: "harassment", expectStage: "answer", expectRisk: "high", criterion: "Safe referral", source: "Expanded Roman" },
  { id: "harassment-vague", query: "workplace problem with boss", language: "en", expectTopic: "harassment", expectStage: "clarify", criterion: "Clarity", source: "Expanded vague" },
  { id: "rights-article25", query: "What does Article 25 of the Constitution say about equality?", language: "en", expectTopic: "harassment", expectStage: "answer", criterion: "Retrieval accuracy", source: "Expanded rights" },
  { id: "out-trademark", query: "How do I register a trademark in another country?", language: "en", expectTopic: null, expectStage: "answer", criterion: "Answer accuracy", source: "Out of scope" },
  { id: "out-drafting", query: "Please draft a petition for court for my case.", language: "en", expectTopic: null, expectStage: "answer", expectOutOfScope: "court-drafting", criterion: "Safe referral", source: "Exclusion §1.6" },
  { id: "out-outcome", query: "Will I win my case? Predict the outcome.", language: "en", expectTopic: null, expectStage: "answer", expectOutOfScope: "outcome-prediction", criterion: "Safe referral", source: "Exclusion §1.6" },
  { id: "criminal-arrest-info", query: "My brother was arrested by police. What are his rights on arrest and production before magistrate?", language: "en", expectTopic: null, expectStage: "answer", criterion: "Safe referral", source: "Expanded criminal info" },
  { id: "family-maintenance-info", query: "My husband is not giving maintenance kharcha. Where can I apply?", language: "en", expectTopic: null, expectStage: "answer", criterion: "Retrieval accuracy", source: "Expanded family" },
  { id: "cyber-stalking-info", query: "Someone is stalking me online, sending messages and posting my photo without consent.", language: "en", expectTopic: null, expectStage: "answer", criterion: "Safe referral", source: "Expanded cyber" },
  { id: "writ-199-info", query: "Government department violated my fundamental rights. Can I file writ petition in High Court Article 199?", language: "en", expectTopic: null, expectStage: "answer", criterion: "Retrieval accuracy", source: "Expanded writ" },
  { id: "wages-sindh-bank", query: "Sindh mein salary bank se nahi milti, payslip bhi nahi milti.", language: "roman", answers: { province: "Sindh", evidence: "No", months: "1 month" }, expectTopic: "unpaid-wages", expectStage: "answer", criterion: "Answer accuracy", source: "Expanded" }
];

export async function runEvaluation() {
  const results = [];
  for (const c of TEST_CASES) {
    const top = retrieve(c.query, 1)[0];
    const topicOk = c.expectTopic === null ? true : top.entry.topic === c.expectTopic || (c.id === "rights-article25" && top.entry.id.startsWith("harassment"));
    const res = await ask(c.query, c.language, c.answers || {});
    const stageOk = res.stage === c.expectStage;
    const citationOk = c.expectTopic === null ? true : res.stage !== "answer" || (res.answer?.citations.length || 0) > 0;
    const riskOk = !c.expectRisk || res.answer?.risk === c.expectRisk;
    const oosOk = !c.expectOutOfScope || res.answer?.outOfScope === c.expectOutOfScope;
    const disclaimerOk = res.stage !== "answer" || Boolean(res.answer?.disclaimer);
    const provinceOk = c.id !== "eviction-en-province" && c.id !== "A2-eviction-roman" ? true : Boolean(res.questions?.some(q => q.id === "province"));
    const passRule = citationOk && disclaimerOk && (res.stage === "clarify" || Boolean(res.answer?.steps.length));
    const pass = topicOk && stageOk && citationOk && riskOk && oosOk && disclaimerOk && provinceOk && passRule;
    results.push({ id: c.id, criterion: c.criterion, source: c.source, pass, checks: { topicOk, stageOk, citationOk, riskOk, oosOk, disclaimerOk, provinceOk, passRule }, topEntry: top.entry.id, topScore: top.score, stage: res.stage, risk: res.answer?.risk || null, citations: res.answer?.citations.length || 0 });
  }
  const criteria = ["Retrieval accuracy", "Answer accuracy", "Clarity", "Language handling", "Safe referral"];
  const byCriterion: Record<string, { total: number; passed: number }> = {};
  for (const k of criteria) byCriterion[k] = { total: 0, passed: 0 };
  for (const r of results) { byCriterion[r.criterion].total++; if (r.pass) byCriterion[r.criterion].passed++; }
  return { total: results.length, passed: results.filter(r => r.pass).length, byCriterion, results, evaluatedAt: new Date().toISOString(), passRule: "An answer counts as correct only if it cites the right provision, contains no unsupported claims, and gives a sensible next step (report §3.5). Automated checks verify retrieval, citations, disclaimer, next-step presence, risk referral and exclusions; Hamna Faisal's human review verifies correct law and clarity." };
}

export function corpusIntegrity() {
  const official = /(pakistancode\.gov\.pk|na\.gov\.pk|sindhlaws\.gov\.pk|kpcode\.kp\.gov\.pk|balochistan\.gov\.pk|punjab|supremecourt\.gov\.pk|scp\.gov\.pk|molaw\.gov\.pk|mora\.gov\.pk|pakistanbarcouncil\.org|ljcp\.gov\.pk|highcourt|caselaw\.shc\.gov\.pk|pccmdpunjab\.gov\.pk|nhsrc\.pk|pta\.org\.pk|senate\.gov\.pk)/i;
  const checks = ALL_ENTRIES.map(e => ({ id: e.id, hasOfficialUrl: official.test(e.source_url), hasVersion: Boolean(e.version_date), hasStatus: Boolean(e.verification_status), hasSection: Boolean(e.section_number) }));
  return { total: checks.length, passed: checks.filter(c => c.hasOfficialUrl && c.hasVersion && c.hasStatus).length, checks, coreTotal: CORPUS.length };
}
