import { CORPUS, CorpusEntry, DISCLAIMERS, Lang, docsFor, stepsFor, summaryFor } from "@/data/corpus";
import { NO_SOURCE_THRESHOLD, retrieve } from "@/lib/retrieval";
import { detectLanguage } from "@/lib/lang";

export interface ClarifyQuestion { id: string; text_en: string; text_ur: string; text_roman: string; options: string[]; options_ur: string[]; options_roman: string[]; }
export interface CitationLogic { province?: string; topic: string; }
export interface Citation { entry_id: string; title: string; act_name: string; section_number: string; provision_label: string; source_name: string; source_url: string; version_date: string; verification_status: string; matched_terms: string[]; logic: CitationLogic; }
export interface Answer { summary: string; citations: Citation[]; steps: string[]; documents: string[]; risk: "low" | "medium" | "high"; risk_message: string | null; disclaimer: string; mode: "verified-source" | "llm-grounded"; topic: string | null; caveat?: string; outOfScope?: string; llmFailed?: boolean; }
export interface AskResult { stage: "clarify" | "answer"; questions?: ClarifyQuestion[]; answer?: Answer; retrieval: { entry_id: string; score: number }[]; }

// Picks the string for the active language.
function L(lang: Lang, en: string, ur: string, roman: string): string { return lang === "ur" ? ur : lang === "roman" ? roman : en; }

const PROVINCES = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad / Other"];
const PROVINCES_UR = ["پنجاب", "سندھ", "خیبر پختونخوا", "بلوچستان", "اسلام آباد / دیگر"];
const PROVINCES_ROMAN = ["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad / Other"];

export const QUESTIONS: Record<string, ClarifyQuestion[]> = {
  "unpaid-wages": [
    { id: "province", text_en: "In which province is your workplace?", text_ur: "آپ کی کام کی جگہ کس صوبے میں ہے؟", text_roman: "Aap ki kaam ki jagah kis soobay mein hai?", options: PROVINCES, options_ur: PROVINCES_UR, options_roman: PROVINCES_ROMAN },
    { id: "evidence", text_en: "Do you have a contract, payslips or bank records?", text_ur: "کیا آپ کے پاس معاہدہ، پے سلپس یا بینک ریکارڈ ہے؟", text_roman: "Kya aap ke paas contract, payslips ya bank record hai?", options: ["Yes", "Some", "No"], options_ur: ["جی ہاں", "کچھ ہے", "نہیں"], options_roman: ["Ji haan", "Kuch hai", "Nahi"] },
    { id: "months", text_en: "How many months of salary are unpaid?", text_ur: "کتنے مہینوں کی تنخواہ باقی ہے؟", text_roman: "Kitnay mahinon ki salary baqi hai?", options: ["1 month", "2 months", "3 or more months"], options_ur: ["1 مہینہ", "2 مہینے", "3 یا زیادہ مہینے"], options_roman: ["1 mahina", "2 mahinay", "3 ya zyada mahinay"] }
  ],
  "eviction": [
    { id: "province", text_en: "In which province is the rented property?", text_ur: "کرایہ کی جائیداد کس صوبے میں ہے؟", text_roman: "Kiraya ki jaidad kis soobay mein hai?", options: PROVINCES, options_ur: PROVINCES_UR, options_roman: PROVINCES_ROMAN },
    { id: "notice", text_en: "Have you received a written eviction notice?", text_ur: "کیا آپ کو تحریری بے دخلی کا نوٹس ملا ہے؟", text_roman: "Kya aap ko tehreeri be-dakhli ka notice mila hai?", options: ["Yes", "No", "Verbal only"], options_ur: ["جی ہاں", "نہیں", "صرف زبانی"], options_roman: ["Ji haan", "Nahi", "Sirf zabani"] },
    { id: "agreement", text_en: "Do you have a written rent agreement and receipts?", text_ur: "کیا آپ کے پاس تحریری کرایہ نامہ اور رسیدیں ہیں؟", text_roman: "Kya aap ke paas tehreeri kiraya-nama aur raseeden hain?", options: ["Yes, both", "Agreement only", "Receipts only", "Neither"], options_ur: ["جی ہاں، دونوں", "صرف معاہدہ", "صرف رسیدیں", "کوئی نہیں"], options_roman: ["Ji haan, dono", "Sirf muahida", "Sirf raseeden", "Koi nahi"] }
  ],
  "harassment": [
    { id: "safety", text_en: "Are you safe right now, or is there an immediate threat?", text_ur: "کیا آپ اس وقت محفوظ ہیں، یا فوری خطرہ ہے؟", text_roman: "Kya aap is waqt mehfooz hain, ya fori khatra hai?", options: ["I am safe now", "There is an immediate threat", "I fear retaliation"], options_ur: ["میں اس وقت محفوظ ہوں", "فوری خطرہ ہے", "مجھے انتقامی کارروائی کا ڈر ہے"], options_roman: ["Main is waqt mehfooz hoon", "Fori khatra hai", "Mujhe intiqami karwai ka dar hai"] },
    { id: "evidence", text_en: "Do you have messages, emails or witnesses?", text_ur: "کیا آپ کے پاس پیغامات، ای میلز یا گواہ ہیں؟", text_roman: "Kya aap ke paas messages, emails ya gawah hain?", options: ["Yes", "Some notes only", "No"], options_ur: ["جی ہاں", "صرف کچھ نوٹس", "نہیں"], options_roman: ["Ji haan", "Sirf kuch notes", "Nahi"] },
    { id: "complaint", text_en: "Have you complained to the workplace Inquiry Committee?", text_ur: "کیا آپ نے انکوائری کمیٹی کو شکایت کی ہے؟", text_roman: "Kya aap ne Inquiry Committee ko shikayat ki hai?", options: ["Yes", "No", "No committee exists"], options_ur: ["جی ہاں", "نہیں", "کوئی کمیٹی نہیں ہے"], options_roman: ["Ji haan", "Nahi", "Koi committee nahi hai"] }
  ]
};

const OUT_OF_SCOPE: { id: string; label: string; words: string[]; guidance: string; guidance_ur: string; guidance_roman: string }[] = [
  { id: "court-drafting", label: "Court-document drafting", words: ["draft", "petition draft", "write my case", "application draft", "plaint", "draft a notice for court"], guidance: "AdlAI does not draft court documents. A licensed lawyer can draft and file documents for your case.", guidance_ur: "عدل اے آئی عدالتی دستاویزات تیار نہیں کرتا۔ لائسنس یافتہ وکیل آپ کے کیس کی دستاویزات تیار کر کے دائر کر سکتا ہے۔", guidance_roman: "AdlAI adalati dastavezat tayyar nahi karta. Licensed wakeel aap ke case ki dastavezat tayyar kar ke darj kar sakta hai." },
  { id: "outcome-prediction", label: "Outcome prediction", words: ["will i win", "chance of winning", "predict", "guarantee", "outcome of my case", "jeet"], guidance: "AdlAI cannot predict case outcomes. Outcomes depend on facts, evidence and the court — a lawyer who reviews your documents can advise.", guidance_ur: "عدل اے آئی کیس کے نتیجے کی پیش گوئی نہیں کر سکتا۔ نتیجہ حقائق، ثبوت اور عدالت پر منحصر ہوتا ہے — آپ کی دستاویزات دیکھنے والا وکیل مشورہ دے سکتا ہے۔", guidance_roman: "AdlAI case ke natijay ki pesh goi nahi kar sakta. Natija haqaiq, saboot aur adalat par munhasir hota hai — aap ki dastavezat dekhnay wala wakeel mashwara de sakta hai." },
  { id: "criminal-defence", label: "Criminal defence drafting/representation", words: ["draft bail", "write bail application", "represent me in criminal", "defend me in court"], guidance: "AdlAI gives criminal-law information (FIR, arrest safeguards, bail basics) with urgent lawyer referral, but does not draft bail applications or conduct a defence. Contact a licensed criminal lawyer immediately, especially if someone is in custody.", guidance_ur: "عدل اے آئی فوجداری قانون کی معلومات (ایف آئی آر، گرفتاری کے تحفظات، ضمانت کی بنیادی باتیں) فوری وکیل کی طرف رہنمائی کے ساتھ دیتا ہے، مگر ضمانت کی درخواستیں تیار نہیں کرتا اور نہ دفاع کرتا ہے۔ فوری طور پر لائسنس یافتہ فوجداری وکیل سے رابطہ کریں، خاص طور پر اگر کوئی حراست میں ہو۔", guidance_roman: "AdlAI fojdari qanoon ki maloomat (FIR, giraftari ke tahaffuzat, zamanat ki bunyadi baaten) fori wakeel ki taraf rehnumai ke saath deta hai, magar zamanat ki darkhwasten tayyar nahi karta aur na difa karta hai. Fori tor par licensed fojdari wakeel se rabta karen, khaas tor par agar koi hirasat mein ho." },
  { id: "family-property-complex", label: "Complex family / property drafting", words: ["draft divorce", "draft khula petition", "write custody case", "draft property suit"], guidance: "AdlAI gives family/property information from verified provisions with lawyer referral, but does not draft petitions or conduct complex family/property cases. A licensed lawyer must examine your documents.", guidance_ur: "عدل اے آئی تصدیق شدہ دفعات سے خاندانی/جائیداد کی معلومات وکیل کی طرف رہنمائی کے ساتھ دیتا ہے، مگر درخواستیں تیار نہیں کرتا اور نہ پیچیدہ خاندانی/جائیداد کے کیس چلاتا ہے۔ لائسنس یافتہ وکیل کو آپ کی دستاویزات دیکھنا چاہئیں۔", guidance_roman: "AdlAI tasdeeq shuda dafaat se khandani/jaidad ki maloomat wakeel ki taraf rehnumai ke saath deta hai, magar darkhwasten tayyar nahi karta aur na pechida khandani/jaidad ke case chalata hai. Licensed wakeel ko aap ki dastavezat dekhna chahiye." },
  { id: "representation", label: "Representation", words: ["represent me", "appear for me", "be my lawyer", "fight my case"], guidance: "AdlAI cannot represent you. Only a licensed lawyer can represent you before a court or tribunal.", guidance_ur: "عدل اے آئی آپ کی نمائندگی نہیں کر سکتا۔ عدالت یا ٹریبونل کے سامنے صرف لائسنس یافتہ وکیل آپ کی نمائندگی کر سکتا ہے۔", guidance_roman: "AdlAI aap ki numaindagi nahi kar sakta. Adalat ya Tribunal ke samnay sirf licensed wakeel aap ki numaindagi kar sakta hai." },
  { id: "ip-registration", label: "Trademark / IP registration", words: ["trademark", "trade mark", "patent registration", "copyright registration"], guidance: "AdlAI's verified corpus does not cover trademark/IP registration, so no verified source was found. For Pakistan, trademark matters go through the Intellectual Property Organization of Pakistan (IPO-Pakistan); foreign registration needs local counsel in that country.", guidance_ur: "عدل اے آئی کے تصدیق شدہ ذخیرے میں ٹریڈ مارک/آئی پی رجسٹریشن شامل نہیں، اس لیے کوئی تصدیق شدہ ماخذ نہیں ملا۔ پاکستان میں ٹریڈ مارک کے معاملات انٹلیکچوئل پراپرٹی آرگنائزیشن آف پاکستان (IPO-Pakistan) کے ذریعے ہوتے ہیں؛ بیرون ملک رجسٹریشن کے لیے اس ملک کے مقامی وکیل کی ضرورت ہوتی ہے۔", guidance_roman: "AdlAI ke tasdeeq shuda zakheeray mein trademark/IP registration shamil nahi, is liye koi tasdeeq shuda makhaz nahi mila. Pakistan mein trademark ke muamlat Intellectual Property Organization of Pakistan (IPO-Pakistan) ke zariye hotay hain; berun-e-mulk registration ke liye us mulk ke maqami wakeel ki zaroorat hoti hai." }
];

function detectOutOfScope(message: string) {
  const m = message.toLowerCase();
  // criminal-defence triggers even if retrieval might match harassment etc., when custody/charge words present
  for (const c of OUT_OF_SCOPE) if (c.words.some(w => m.includes(w))) return c;
  return null;
}

function riskFor(topic: string | null, message: string, answers: Record<string, string>, lang: Lang) {
  const m = message.toLowerCase();
  const highWords = ["threat", "kill", "beat", "force", "lock", "dhamki", "zabardasti", "physical", "danger", "stalk", "touch"];
  if (topic === "harassment") return { risk: "high" as const, msg: L(lang, "This is a sensitive, high-risk matter. Prioritise safety, preserve evidence, and seek confidential help from a licensed lawyer, the Ombudsperson, or a legal-aid / women's support organisation. If in immediate danger, call police 15.", "یہ ایک حساس اور زیادہ خطرے والا معاملہ ہے۔ حفاظت کو ترجیح دیں، ثبوت محفوظ رکھیں، اور لائسنس یافتہ وکیل، محتسب، یا قانونی امداد/خواتین کی معاونت کی تنظیم سے خفیہ مدد لیں۔ فوری خطرہ ہو تو پولیس 15 پر کال کریں۔", "Yeh aik hassas aur zyada khatray wala muamla hai. Hifazat ko tarjeeh den, saboot mehfooz rakhen, aur licensed wakeel, Ombudsperson, ya qanooni imdad/khawateen ki muawanat ki tanzeem se khufiya madad len. Fori khatra ho to police 15 par call karen.") };
  if (highWords.some(w => m.includes(w)) || Object.values(answers).some(v => /threat|force/i.test(v))) return { risk: "high" as const, msg: L(lang, "Your answers suggest a safety or force risk. Contact police (15) if threatened, preserve evidence, and consult a licensed lawyer promptly.", "آپ کے جوابات سے حفاظت یا زبردستی کا خطرہ ظاہر ہوتا ہے۔ دھمکی ہو تو پولیس (15) سے رابطہ کریں، ثبوت محفوظ رکھیں، اور فوری طور پر لائسنس یافتہ وکیل سے مشورہ کریں۔", "Aap ke jawabat se hifazat ya zabardasti ka khatra zahir hota hai. Dhamki ho to police (15) se rabta karen, saboot mehfooz rakhen, aur fori tor par licensed wakeel se mashwara karen.") };
  if (topic === "eviction") return { risk: "medium" as const, msg: L(lang, "Do not vacate under pressure without legal advice. Tenancy law is provincial — confirm your province and consult a lawyer / Rent Controller or Tribunal.", "قانونی مشورے کے بغیر دباؤ میں آ کر مکان خالی نہ کریں۔ کرایہ داری کا قانون صوبائی ہے — اپنا صوبہ یقینی بنائیں اور وکیل/رینٹ کنٹرولر یا ٹریبونل سے مشورہ کریں۔", "Qanooni mashwaray ke baghair dabao mein aa kar makaan khali na karen. Kiraya daari ka qanoon soobai hai — apna sooba yaqeeni banayen aur wakeel/Rent Controller ya Tribunal se mashwara karen.") };
  if (topic === "unpaid-wages") return { risk: "low" as const, msg: null };
  return { risk: "medium" as const, msg: L(lang, "For advice on your specific facts, consult a licensed lawyer or legal-aid service.", "اپنے مخصوص حقائق پر مشورے کے لیے لائسنس یافتہ وکیل یا قانونی امداد کی خدمت سے رجوع کریں۔", "Apne makhsoos haqaiq par mashwaray ke liye licensed wakeel ya qanooni imdad ki khidmat se rujoo karen.") };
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
  return pickNonMvp(scored);
}

// Non-MVP answers use the top entry, plus the 2nd only when it is genuinely
// relevant (>= 40% of the top score) so unrelated steps never leak in.
function pickNonMvp(scored: { entry: CorpusEntry; score: number }[]): CorpusEntry[] {
  if (!scored.length) return [];
  const entries = [scored[0].entry];
  if (scored[1] && scored[1].score >= 0.4 * scored[0].score) entries.push(scored[1].entry);
  return entries;
}

// "Why this law?" evidence: matched terms come from retrieval's Scored.matched
// for the cited entry. pickEntries can cite entries outside the top-3, so the
// lookup runs over the full ranking for the same query. The logic note stays
// structured ({province?, topic}) so the UI can localize it at render time.
function matchedMapFor(query: string): Map<string, string[]> {
  const m = new Map<string, string[]>();
  for (const s of retrieve(query, 500)) m.set(s.entry.id, s.matched);
  return m;
}
function citationFor(e: CorpusEntry, matched: Map<string, string[]>, topic: string, province?: string): Citation {
  return { entry_id: e.id, title: e.title, act_name: e.act_name, section_number: e.section_number, provision_label: e.provision_label, source_name: e.source_name, source_url: e.source_url, version_date: e.version_date, verification_status: e.verification_status, matched_terms: matched.get(e.id) ?? [], logic: province ? { province, topic } : { topic } };
}

export interface ByokSettings { key: string; baseUrl: string; model: string; }

// Optional bring-your-own-key LLM summary, grounded only in retrieved
// entries. Returns null on any failure (bad key, bad URL, network) so the
// caller falls back to the verified-source summary and flags llmFailed.
async function llmSummary(byok: ByokSettings, entries: CorpusEntry[], message: string, answers: Record<string, string>, lang: Lang): Promise<string | null> {
  try {
    const base = (byok.baseUrl || "https://api.openai.com/v1").replace(/\/$/, "");
    const grounding = entries.map(e => `[${e.id}] ${e.act_name} — ${e.provision_label} | ${e.source_name} | ${e.source_url}\n${e.summary_en}`).join("\n\n");
    const resp = await fetch(`${base}/chat/completions`, { method: "POST", signal: AbortSignal.timeout(15000), headers: { "Content-Type": "application/json", Authorization: `Bearer ${byok.key}` }, body: JSON.stringify({ model: byok.model || "gpt-4o-mini", temperature: 0.2, messages: [{ role: "system", content: "You are AdlAI, a legal INFORMATION assistant for Pakistan. Answer ONLY from retrieved sources. Cite provision labels. Never invent section numbers. Plain language. Remind user this is legal information, not legal advice." }, { role: "user", content: `Language: ${lang}\nQuestion: ${message}\nAnswers: ${JSON.stringify(answers)}\n\nRetrieved sources:\n${grounding}\n\nWrite a short plain-language summary (max 180 words) using only these sources.` }] }) });
    if (!resp.ok) return null;
    const data: any = await resp.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch { return null; }
}

export async function ask(message: string, language: Lang = "en", answers: Record<string, string> = {}, byok?: ByokSettings | null): Promise<AskResult> {
  const requested: Lang = (["en", "ur", "roman"].includes(language) ? language : "en") as Lang;
  const detected = detectLanguage(message);
  const lang: Lang = detected !== "en" ? detected : requested;
  const disclaimer = DISCLAIMERS[lang];
  const oos = detectOutOfScope(message);
  const scored = retrieve(message + " " + Object.values(answers).join(" "), 3);
  const retrieval = scored.map(s => ({ entry_id: s.entry.id, score: s.score }));

  if (oos) {
    return { stage: "answer", retrieval, answer: { summary: L(lang, oos.guidance, oos.guidance_ur, oos.guidance_roman), citations: [], steps: [L(lang, "Write down the facts and dates.", "حقائق اور تاریخیں لکھیں۔", "Haqaiq aur tareekhen likhen."), L(lang, "Collect CNIC and relevant documents.", "شناختی کارڈ اور متعلقہ دستاویزات جمع کریں۔", "CNIC aur mutaliqa dastavezat jama karen."), L(lang, "Consult a licensed lawyer or legal-aid organisation in your district — see the Help page.", "اپنے ضلع میں لائسنس یافتہ وکیل یا قانونی امداد کی تنظیم سے مشورہ کریں — مدد کا صفحہ دیکھیں۔", "Apne zila mein licensed wakeel ya qanooni imdad ki tanzeem se mashwara karen — Help page dekhen.")], documents: [L(lang, "CNIC copy", "شناختی کارڈ کی نقل", "CNIC copy"), L(lang, "Relevant notices / documents", "متعلقہ نوٹس / دستاویزات", "Mutaliqa notice / dastavezat")], risk: oos.id === "criminal-defence" ? "high" : "medium", risk_message: L(lang, "This matter is outside AdlAI's scope (report §1.6 exclusions). A licensed lawyer is the safe next step.", "یہ معاملہ عدل اے آئی کے دائرہ کار سے باہر ہے (رپورٹ §1.6 اخراجات)۔ لائسنس یافتہ وکیل ہی محفوظ اگلا قدم ہے۔", "Yeh muamla AdlAI ke daira-e-kaar se bahar hai (report §1.6 exclusions). Licensed wakeel hi mehfooz agla qadam hai."), disclaimer, mode: "verified-source", topic: null, outOfScope: oos.id } };
  }

  const top = scored[0];
  if (!top || top.score < NO_SOURCE_THRESHOLD) {
    const summary = lang === "ur" ? "معذرت، ہمیں آپ کے سوال کے لیے کوئی تصدیق شدہ ماخذ نہیں ملا، اس لیے عدل اے آئی اندازہ نہیں لگائے گا۔ لائسنس یافتہ وکیل یا قانونی امداد سے مشورہ کریں، یا قوانین کے صفحے پر سرکاری ماخذ تلاش کریں۔" : lang === "roman" ? "Mazrat, humein aap ke sawal ke liye koi tasdeeq shuda makhaz nahi mila, is liye AdlAI andaza nahi lagaye ga. Licensed wakeel ya qanooni imdad se mashwara karen, ya Laws page par sarkari makhaz talash karen." : "Sorry, we found no verified source for your question, so AdlAI will not guess. Please consult a licensed lawyer or legal-aid service, or browse the official source registry on the Laws page.";
    return { stage: "answer", retrieval, answer: { summary, citations: [], steps: [L(lang, "Write down facts and dates.", "حقائق اور تاریخیں لکھیں۔", "Haqaiq aur tareekhen likhen."), L(lang, "Collect CNIC, contracts, notices and receipts.", "شناختی کارڈ، معاہدے، نوٹس اور رسیدیں جمع کریں۔", "CNIC, muahiday, notice aur raseeden jama karen."), L(lang, "Consult a licensed lawyer or legal-aid organisation — see the Help page.", "لائسنس یافتہ وکیل یا قانونی امداد کی تنظیم سے مشورہ کریں — مدد کا صفحہ دیکھیں۔", "Licensed wakeel ya qanooni imdad ki tanzeem se mashwara karen — Help page dekhen.")], documents: [L(lang, "CNIC copy", "شناختی کارڈ کی نقل", "CNIC copy")], risk: "medium", risk_message: L(lang, "No verified provision was retrieved, so no cited answer can be given.", "کوئی تصدیق شدہ دفعہ نہیں ملی، اس لیے حوالے کے ساتھ جواب نہیں دیا جا سکتا۔", "Koi tasdeeq shuda dafa nahi mili, is liye hawalay ke saath jawab nahi diya ja sakta."), disclaimer, mode: "verified-source", topic: null } };
  }

  const mvpTopic = top.entry.id.startsWith("wages-") ? "unpaid-wages" : top.entry.id.startsWith("tenancy-") ? "eviction" : top.entry.id.startsWith("harassment-") ? "harassment" : null;
  if (!mvpTopic) {
    const entries = pickNonMvp(scored);
    const matched = matchedMapFor(message + " " + Object.values(answers).join(" "));
    const citations: Citation[] = entries.map(e => citationFor(e, matched, entries[0].act_name));
    const steps = Array.from(new Set(entries.flatMap(e => stepsFor(e, lang))));
    const documents = Array.from(new Set(entries.flatMap(e => docsFor(e, lang))));
    const summary = entries.map(e => summaryFor(e, lang)).join(" ");
    const cat = entries[0].id;
    const high = /peca|mflo|family|guardians|const-art-(9|10|14|199)/.test(cat);
    const baseAnswer: Answer = { summary, citations, steps, documents, risk: high ? "high" : "medium", risk_message: L(lang, "This is legal information from verified provisions, not advice for your case. Complex criminal, family and property matters require a licensed lawyer — see the Help page for legal-aid routes.", "یہ تصدیق شدہ دفعات سے قانونی معلومات ہیں، آپ کے کیس کا مشورہ نہیں۔ پیچیدہ فوجداری، خاندانی اور جائیداد کے معاملات کے لیے لائسنس یافتہ وکیل ضروری ہے — قانونی امداد کے راستوں کے لیے مدد کا صفحہ دیکھیں۔", "Yeh tasdeeq shuda dafaat se qanooni maloomat hain, aap ke case ka mashwara nahi. Pechida fojdari, khandani aur jaidad ke muamlat ke liye licensed wakeel zaroori hai — qanooni imdad ke raston ke liye Help page dekhen."), disclaimer, mode: "verified-source", topic: entries[0].act_name, caveat: L(lang, "Coverage honesty: AdlAI bundles provision entries for major codes/acts and links every citation to its official full text. Where an entry is marked pending, no section number is claimed.", "کوریج کی وضاحت: عدل اے آئی بڑے قوانین/ایکٹس کی دفعات شامل کرتا ہے اور ہر حوالے کو اس کے سرکاری مکمل متن سے جوڑتا ہے۔ جہاں اندراج زیر التوا ہو، وہاں سیکشن نمبر کا دعویٰ نہیں کیا جاتا۔", "Coverage ki wazahat: AdlAI baray qawaneen/Acts ki dafaat shamil karta hai aur har hawalay ko us ke sarkari mukammal matan se jorta hai. Jahan entry pending ho, wahan section number ka dawa nahi kiya jata.") };
    if (byok?.key) {
      const text = await llmSummary(byok, entries, message, answers, lang);
      if (text) return { stage: "answer", retrieval, answer: { ...baseAnswer, summary: text, mode: "llm-grounded" } };
      baseAnswer.llmFailed = true;
    }
    return { stage: "answer", retrieval, answer: baseAnswer };
  }
  const topic = mvpTopic;
  const questions = QUESTIONS[topic] || [];
  // Every clarifying question must be answered before a cited answer is
  // given (matches the UI, which keeps "Get cited answer" disabled).
  if (questions.some(q => !answers[q.id])) return { stage: "clarify", questions, retrieval };

  const entries = pickEntries(topic, answers, scored);
  const matched = matchedMapFor(message + " " + Object.values(answers).join(" "));
  // Province logic applies whenever pickEntries chose by province (wages and
  // tenancy are provincial); harassment has no province question.
  const logicProvince = (topic === "unpaid-wages" || topic === "eviction") && answers["province"] ? answers["province"] : undefined;
  const citations: Citation[] = entries.map(e => citationFor(e, matched, topic, logicProvince));
  const steps = Array.from(new Set(entries.flatMap(e => stepsFor(e, lang))));
  const documents = Array.from(new Set(entries.flatMap(e => docsFor(e, lang))));
  let summary = entries.map(e => summaryFor(e, lang)).join(" ");
  let caveat: string | undefined;
  const prov = (answers["province"] || "").toLowerCase();
  if (topic === "eviction") caveat = lang === "en" ? "Important: tenancy law is provincial. This answer follows your selected province; another province's law and forum will differ." : lang === "roman" ? "Ahem: kiraya daari ka qanoon soobai hai. Yeh jawab aap ke muntakhab soobay ke mutabiq hai; doosray soobay ka qanoon mukhtalif hoga." : "اہم: کرایہ داری کا قانون صوبائی ہے۔ یہ جواب آپ کے منتخب کردہ صوبے کے مطابق ہے؛ دوسرے صوبے کا قانون مختلف ہوگا۔";
  if (topic === "unpaid-wages" && prov && !prov.includes("punjab") && !prov.includes("sindh")) caveat = L(lang, "Provincial caveat: wage Acts are province-adapted. AdlAI v1 has verified Punjab and Sindh texts; KP/Balochistan/Islamabad wage texts are pending Hamna Faisal's verification, so treat the Punjab framework above as general guidance and confirm with your provincial Labour Department.", "صوبائی وضاحت: اجرت کے قوانین صوبے کے مطابق ڈھالے گئے ہیں۔ عدل اے آئی v1 میں پنجاب اور سندھ کے متن تصدیق شدہ ہیں؛ خیبر پختونخوا/بلوچستان/اسلام آباد کے متن حمنہ فیصل کی تصدیق کے منتظر ہیں، اس لیے اوپر کے پنجاب فریم ورک کو عمومی رہنمائی سمجھیں اور اپنے صوبائی محکمہ محنت سے تصدیق کریں۔", "Soobai wazahat: ujrat ke qawaneen soobay ke mutabiq dhalay gaye hain. AdlAI v1 mein Punjab aur Sindh ke matan tasdeeq shuda hain; KP/Balochistan/Islamabad ke matan Hamna Faisal ki tasdeeq ke muntazir hain, is liye oopar ke Punjab framework ko aam rehnumai samjhen aur apne soobai Labour Department se tasdeeq karen.");
  if (topic === "harassment") caveat = L(lang, "Province note: the harassment Act text verified in AdlAI v1 is the Punjab-adapted 2010 Act. Provincial adaptations and Ombudsperson offices differ — confirm your province's current office with a lawyer/legal-aid service. The federal 2022 amendment is pending verification in AdlAI's review layer.", "صوبائی نوٹ: عدل اے آئی v1 میں تصدیق شدہ ہراسانی قانون پنجاب کے مطابق ڈھالا گیا 2010 کا ایکٹ ہے۔ صوبائی صورتوں اور محتسب کے دفاتر مختلف ہوتے ہیں — اپنے صوبے کے موجودہ دفتر کی وکیل/قانونی امداد سے تصدیق کریں۔ وفاقی 2022 ترمیم عدل اے آئی کی جائزہ تہہ میں تصدیق کی منتظر ہے۔", "Soobai note: AdlAI v1 mein tasdeeq shuda harasani qanoon Punjab ke mutabiq dhala gaya 2010 ka Act hai. Soobai suraten aur Ombudsperson ke dafatir mukhtalif hotay hain — apne soobay ke mojooda daftar ki wakeel/qanooni imdad se tasdeeq karen. Wafaqi 2022 tarmeem AdlAI ki jaiza teh mein tasdeeq ki muntazir hai.");
  const { risk, msg } = riskFor(topic, message, answers, lang);

  if (byok?.key) {
    const text = await llmSummary(byok, entries, message, answers, lang);
    if (text) return { stage: "answer", retrieval, answer: { summary: text, citations, steps, documents, risk, risk_message: msg, disclaimer, mode: "llm-grounded", topic, caveat } };
    return { stage: "answer", retrieval, answer: { summary, citations, steps, documents, risk, risk_message: msg, disclaimer, mode: "verified-source", topic, caveat, llmFailed: true } };
  }
  return { stage: "answer", retrieval, answer: { summary, citations, steps, documents, risk, risk_message: msg, disclaimer, mode: "verified-source", topic, caveat } };
}
