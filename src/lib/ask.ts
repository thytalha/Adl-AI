import { CORPUS, CorpusEntry, DISCLAIMERS, Lang, docsFor, stepsFor, summaryFor } from "@/data/corpus";
import { NO_SOURCE_THRESHOLD, retrieve } from "@/lib/retrieval";

export interface ClarifyQuestion { id: string; text_en: string; text_ur: string; text_roman: string; options: string[]; }
export interface Citation { entry_id: string; title: string; act_name: string; section_number: string; provision_label: string; source_name: string; source_url: string; version_date: string; verification_status: string; }
export interface Answer { summary: string; citations: Citation[]; steps: string[]; documents: string[]; risk: "low" | "medium" | "high"; risk_message: string | null; disclaimer: string; mode: "verified-source" | "llm-grounded"; topic: string | null; caveat?: string; outOfScope?: string; }
export interface AskResult { stage: "clarify" | "answer"; questions?: ClarifyQuestion[]; answer?: Answer; retrieval: { entry_id: string; score: number }[]; }

export const QUESTIONS: Record<string, ClarifyQuestion[]> = {
  "unpaid-wages": [
    { id: "province", text_en: "In which province is your workplace?", text_ur: "آپ کی کام کی جگہ کس صوبے میں ہے؟", text_roman: "Aap ki kaam ki jagah kis soobay mein hai?", options: ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad / Other"] },
    { id: "evidence", text_en: "Do you have a contract, payslips or bank records?", text_ur: "کیا آپ کے پاس معاہدہ، پے سلپس یا بینک ریکارڈ ہے؟", text_roman: "Kya aap ke paas contract, payslips ya bank record hai?", options: ["Yes", "Some", "No"] },
    { id: "months", text_en: "How many months of salary are unpaid?", text_ur: "کتنے مہینوں کی تنخواہ باقی ہے؟", text_roman: "Kitnay mahinon ki salary baqi hai?", options: ["1 month", "2 months", "3 or more months"] }
  ],
  "eviction": [
    { id: "province", text_en: "In which province is the rented property?", text_ur: "کرایہ کی جائیداد کس صوبے میں ہے؟", text_roman: "Kiraya ki jaidad kis soobay mein hai?", options: ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad / Other"] },
    { id: "notice", text_en: "Have you received a written eviction notice?", text_ur: "کیا آپ کو تحریری بے دخلی کا نوٹس ملا ہے؟", text_roman: "Kya aap ko tehreeri be-dakhli ka notice mila hai?", options: ["Yes", "No", "Verbal only"] },
    { id: "agreement", text_en: "Do you have a written rent agreement and receipts?", text_ur: "کیا آپ کے پاس تحریری کرایہ نامہ اور رسیدیں ہیں؟", text_roman: "Kya aap ke paas tehreeri kiraya-nama aur raseeden hain?", options: ["Yes, both", "Agreement only", "Receipts only", "Neither"] }
  ],
  "harassment": [
    { id: "safety", text_en: "Are you safe right now, or is there an immediate threat?", text_ur: "کیا آپ اس وقت محفوظ ہیں، یا فوری خطرہ ہے؟", text_roman: "Kya aap is waqt mehfooz hain, ya fori khatra hai?", options: ["I am safe now", "There is an immediate threat", "I fear retaliation"] },
    { id: "evidence", text_en: "Do you have messages, emails or witnesses?", text_ur: "کیا آپ کے پاس پیغامات، ای میلز یا گواہ ہیں؟", text_roman: "Kya aap ke paas messages, emails ya gawah hain?", options: ["Yes", "Some notes only", "No"] },
    { id: "complaint", text_en: "Have you complained to the workplace Inquiry Committee?", text_ur: "کیا آپ نے انکوائری کمیٹی کو شکایت کی ہے؟", text_roman: "Kya aap ne Inquiry Committee ko shikayat ki hai?", options: ["Yes", "No", "No committee exists"] }
  ]
};

const OUT_OF_SCOPE: { id: string; label: string; words: string[]; guidance: string }[] = [
  { id: "court-drafting", label: "Court-document drafting", words: ["draft", "petition draft", "write my case", "application draft", "plaint", "draft a notice for court"], guidance: "AdlAI does not draft court documents. A licensed lawyer can draft and file documents for your case." },
  { id: "outcome-prediction", label: "Outcome prediction", words: ["will i win", "chance of winning", "predict", "guarantee", "outcome of my case", "jeet"], guidance: "AdlAI cannot predict case outcomes. Outcomes depend on facts, evidence and the court — a lawyer who reviews your documents can advise." },
  { id: "criminal-defence", label: "Criminal defence drafting/representation", words: ["draft bail", "write bail application", "represent me in criminal", "defend me in court"], guidance: "AdlAI gives criminal-law information (FIR, arrest safeguards, bail basics) with urgent lawyer referral, but does not draft bail applications or conduct a defence. Contact a licensed criminal lawyer immediately, especially if someone is in custody." },
  { id: "family-property-complex", label: "Complex family / property drafting", words: ["draft divorce", "draft khula petition", "write custody case", "draft property suit"], guidance: "AdlAI gives family/property information from verified provisions with lawyer referral, but does not draft petitions or conduct complex family/property cases. A licensed lawyer must examine your documents." },
  { id: "representation", label: "Representation", words: ["represent me", "appear for me", "be my lawyer", "fight my case"], guidance: "AdlAI cannot represent you. Only a licensed lawyer can represent you before a court or tribunal." },
  { id: "ip-registration", label: "Trademark / IP registration", words: ["trademark", "trade mark", "patent registration", "copyright registration"], guidance: "AdlAI's verified corpus does not cover trademark/IP registration, so no verified source was found. For Pakistan, trademark matters go through the Intellectual Property Organization of Pakistan (IPO-Pakistan); foreign registration needs local counsel in that country." }
];

function detectOutOfScope(message: string) {
  const m = message.toLowerCase();
  // criminal-defence triggers even if retrieval might match harassment etc., when custody/charge words present
  for (const c of OUT_OF_SCOPE) if (c.words.some(w => m.includes(w))) return c;
  return null;
}

function riskFor(topic: string | null, message: string, answers: Record<string, string>) {
  const m = message.toLowerCase();
  const highWords = ["threat", "kill", "beat", "force", "lock", "dhamki", "zabardasti", "physical", "danger", "stalk", "touch"];
  if (topic === "harassment") return { risk: "high" as const, msg: "This is a sensitive, high-risk matter. Prioritise safety, preserve evidence, and seek confidential help from a licensed lawyer, the Ombudsperson, or a legal-aid / women's support organisation. If in immediate danger, call police 15." };
  if (highWords.some(w => m.includes(w)) || Object.values(answers).some(v => /threat|force/i.test(v))) return { risk: "high" as const, msg: "Your answers suggest a safety or force risk. Contact police (15) if threatened, preserve evidence, and consult a licensed lawyer promptly." };
  if (topic === "eviction") return { risk: "medium" as const, msg: "Do not vacate under pressure without legal advice. Tenancy law is provincial — confirm your province and consult a lawyer / Rent Controller or Tribunal." };
  if (topic === "unpaid-wages") return { risk: "low" as const, msg: null };
  return { risk: "medium" as const, msg: "For advice on your specific facts, consult a licensed lawyer or legal-aid service." };
}

function pickEntries(topic: string, answers: Record<string, string>, scored: { entry: CorpusEntry; score: number }[]): CorpusEntry[] {
  const byId = (id: string) => CORPUS.find(e => e.id === id)!;
  const prov = (answers["province"] || "").toLowerCase();
  if (topic === "unpaid-wages") {
    if (prov.includes("sindh")) return [byId("wages-03"), byId("wages-04")];
    if (prov.includes("punjab")) return [byId("wages-01"), byId("wages-02")];
    return [byId("wages-01"), byId("wages-02")]; // caveat added for other provinces
  }
  if (topic === "eviction") {
    if (prov.includes("punjab")) return [byId("tenancy-01"), byId("tenancy-03")];
    if (prov.includes("sindh")) return [byId("tenancy-02")];
    return [byId("tenancy-04")];
  }
  if (topic === "harassment") return [byId("harassment-01"), byId("harassment-02"), byId("harassment-03")];
  return scored.slice(0, 2).map(s => s.entry);
}

export interface ByokSettings { key: string; baseUrl: string; model: string; }

export async function ask(message: string, language: Lang = "en", answers: Record<string, string> = {}, byok?: ByokSettings | null): Promise<AskResult> {
  const lang: Lang = (["en", "ur", "roman"].includes(language) ? language : "en") as Lang;
  const disclaimer = DISCLAIMERS[lang];
  const oos = detectOutOfScope(message);
  const scored = retrieve(message + " " + Object.values(answers).join(" "), 3);
  const retrieval = scored.map(s => ({ entry_id: s.entry.id, score: s.score }));

  if (oos) {
    return { stage: "answer", retrieval, answer: { summary: oos.guidance, citations: [], steps: ["Write down the facts and dates.", "Collect CNIC and relevant documents.", "Consult a licensed lawyer or legal-aid organisation in your district — see the Help page."], documents: ["CNIC copy", "Relevant notices / documents"], risk: oos.id === "criminal-defence" ? "high" : "medium", risk_message: "This matter is outside AdlAI's scope (report §1.6 exclusions). A licensed lawyer is the safe next step.", disclaimer, mode: "verified-source", topic: null, outOfScope: oos.id } };
  }

  const top = scored[0];
  if (!top || top.score < NO_SOURCE_THRESHOLD) {
    const summary = lang === "ur" ? "معذرت، ہمیں آپ کے سوال کے لیے کوئی تصدیق شدہ ماخذ نہیں ملا، اس لیے عدل اے آئی اندازہ نہیں لگائے گا۔ لائسنس یافتہ وکیل یا قانونی امداد سے مشورہ کریں، یا قوانین کے صفحے پر سرکاری ماخذ تلاش کریں۔" : lang === "roman" ? "Mazrat, humein aap ke sawal ke liye koi tasdeeq shuda makhaz nahi mila, is liye AdlAI andaza nahi lagaye ga. Licensed wakeel ya qanooni imdad se mashwara karen, ya Laws page par sarkari makhaz talash karen." : "Sorry, we found no verified source for your question, so AdlAI will not guess. Please consult a licensed lawyer or legal-aid service, or browse the official source registry on the Laws page.";
    return { stage: "answer", retrieval, answer: { summary, citations: [], steps: ["Write down facts and dates.", "Collect CNIC, contracts, notices and receipts.", "Consult a licensed lawyer or legal-aid organisation — see the Help page."], documents: ["CNIC copy"], risk: "medium", risk_message: "No verified provision was retrieved, so no cited answer can be given.", disclaimer, mode: "verified-source", topic: null } };
  }

  const mvpTopic = top.entry.id.startsWith("wages-") ? "unpaid-wages" : top.entry.id.startsWith("tenancy-") ? "eviction" : top.entry.id.startsWith("harassment-") ? "harassment" : null;
  if (!mvpTopic) {
    const entries = scored.slice(0, 2).map(s => s.entry);
    const citations: Citation[] = entries.map(e => ({ entry_id: e.id, title: e.title, act_name: e.act_name, section_number: e.section_number, provision_label: e.provision_label, source_name: e.source_name, source_url: e.source_url, version_date: e.version_date, verification_status: e.verification_status }));
    const steps = Array.from(new Set(entries.flatMap(e => stepsFor(e, lang))));
    const documents = Array.from(new Set(entries.flatMap(e => docsFor(e, lang))));
    const summary = entries.map(e => summaryFor(e, lang)).join(" ");
    const cat = entries[0].id;
    const high = /peca|mflo|family|guardians|const-art-(9|10|14|199)/.test(cat);
    return { stage: "answer", retrieval, answer: { summary, citations, steps, documents, risk: high ? "high" : "medium", risk_message: "This is legal information from verified provisions, not advice for your case. Complex criminal, family and property matters require a licensed lawyer — see the Help page for legal-aid routes.", disclaimer, mode: "verified-source", topic: entries[0].act_name, caveat: "Coverage honesty: AdlAI bundles provision entries for major codes/acts and links every citation to its official full text. Where an entry is marked pending, no section number is claimed." } };
  }
  const topic = mvpTopic;
  const questions = QUESTIONS[topic] || [];
  if (questions.some(q => !answers[q.id]) && Object.keys(answers).length === 0) return { stage: "clarify", questions, retrieval };
  if ((topic === "eviction" || topic === "unpaid-wages") && !answers["province"]) return { stage: "clarify", questions, retrieval };

  const entries = pickEntries(topic, answers, scored);
  const citations: Citation[] = entries.map(e => ({ entry_id: e.id, title: e.title, act_name: e.act_name, section_number: e.section_number, provision_label: e.provision_label, source_name: e.source_name, source_url: e.source_url, version_date: e.version_date, verification_status: e.verification_status }));
  const steps = Array.from(new Set(entries.flatMap(e => stepsFor(e, lang))));
  const documents = Array.from(new Set(entries.flatMap(e => docsFor(e, lang))));
  let summary = entries.map(e => summaryFor(e, lang)).join(" ");
  let caveat: string | undefined;
  const prov = (answers["province"] || "").toLowerCase();
  if (topic === "eviction") caveat = lang === "en" ? "Important: tenancy law is provincial. This answer follows your selected province; another province's law and forum will differ." : lang === "roman" ? "Ahem: kiraya daari ka qanoon soobai hai. Yeh jawab aap ke muntakhab soobay ke mutabiq hai; doosray soobay ka qanoon mukhtalif hoga." : "اہم: کرایہ داری کا قانون صوبائی ہے۔ یہ جواب آپ کے منتخب کردہ صوبے کے مطابق ہے؛ دوسرے صوبے کا قانون مختلف ہوگا۔";
  if (topic === "unpaid-wages" && prov && !prov.includes("punjab") && !prov.includes("sindh")) caveat = "Provincial caveat: wage Acts are province-adapted. AdlAI v1 has verified Punjab and Sindh texts; KP/Balochistan/Islamabad wage texts are pending Hamna Faisal's verification, so treat the Punjab framework above as general guidance and confirm with your provincial Labour Department.";
  if (topic === "harassment") caveat = "Province note: the harassment Act text verified in AdlAI v1 is the Punjab-adapted 2010 Act. Provincial adaptations and Ombudsperson offices differ — confirm your province's current office with a lawyer/legal-aid service. The federal 2022 amendment is pending verification in AdlAI's review layer.";
  const { risk, msg } = riskFor(topic, message, answers);

  if (byok?.key) {
    try {
      const base = (byok.baseUrl || "https://api.openai.com/v1").replace(/\/$/, "");
      const grounding = entries.map(e => `[${e.id}] ${e.act_name} — ${e.provision_label} | ${e.source_name} | ${e.source_url}\n${e.summary_en}`).join("\n\n");
      const resp = await fetch(`${base}/chat/completions`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${byok.key}` }, body: JSON.stringify({ model: byok.model || "gpt-4o-mini", temperature: 0.2, messages: [{ role: "system", content: "You are AdlAI, a legal INFORMATION assistant for Pakistan. Answer ONLY from retrieved sources. Cite provision labels. Never invent section numbers. Plain language. Remind user this is legal information, not legal advice." }, { role: "user", content: `Language: ${lang}\nQuestion: ${message}\nAnswers: ${JSON.stringify(answers)}\n\nRetrieved sources:\n${grounding}\n\nWrite a short plain-language summary (max 180 words) using only these sources.` }] }) });
      if (resp.ok) { const data: any = await resp.json(); const text = data?.choices?.[0]?.message?.content?.trim(); if (text) return { stage: "answer", retrieval, answer: { summary: text, citations, steps, documents, risk, risk_message: msg, disclaimer, mode: "llm-grounded", topic, caveat } }; }
    } catch { /* fallback to verified-source mode */ }
  }
  return { stage: "answer", retrieval, answer: { summary, citations, steps, documents, risk, risk_message: msg, disclaimer, mode: "verified-source", topic, caveat } };
}
