import { createContext, useContext } from "react";
import type { Lang } from "@/data/corpus";

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
export function useLang() { return useContext(LangContext); }

export interface UiStrings {
  navAsk: string; navConstitution: string; navLaws: string; navJudiciary: string; navSources: string; navGlossary: string; navHelp: string; navPlans: string; navResearch: string; navReview: string; navAbout: string;
  largeText: string; normalText: string; banner: string;
  consentKicker: string; consentTitle: string; consentB1a: string; consentB1b: string; consentB2: string; consentB3: string; consentB4: string; consentButton: string; consentNote: string;
  heroKicker: string; heroDesc: string; heroRights: string; heroVerified: string; protoKicker: string; inAction: string;
  j1t: string; j1d: string; j2t: string; j2d: string; j3t: string; j3d: string; j4t: string; j4d: string;
  forLabel: string; pEmployee: string; pEmployeeD: string; pTenant: string; pTenantD: string; pStudent: string; pStudentD: string; pBusiness: string; pBusinessD: string;
  describe: string; analyse: string; explainGuide: string; flowLine: string;
  describeProblem: string; placeholder: string; askBtn: string; busy: string; voiceBtn: string; listening: string; newQuestion: string; clearHistory: string; voiceNote: string; voiceUnsupported: string; errorGeneric: string;
  clarifyHeading: string; getCited: string;
  explain: string; verifiedMode: string; llmMode: string; highRisk: string; caution: string; getHelp: string; note: string;
  citedHeading: string; noProvision: string; openOfficial: string; registry: string; sourceChecked: string; pendingReview: string;
  guideHeading: string; docsHeading: string; disclaimerLabel: string;
  helpful: string; notClear: string; thanks: string; download: string; print: string; exportFeedback: string;
  byokTitle: string; byokBody1: string; byokBodyStrong: string; byokBody2: string; apiKey: string; baseUrl: string; model: string; saveBrowser: string; removeKey: string;
  llmFallbackNote: string; byokSaved: string; byokRemoved: string; byokInvalidUrl: string; voiceError: string;
  footerAbout: string; footerPrepared: string; footerPrivacy: string;
  recentHeading: string; recentEmpty: string; coverage1: string; coverageLink: string; coverage2: string; noSourceTag: string;
  demoStart: string; demoTitle: string; demoNext: string; demoBack: string; demoExit: string; demoFinish: string; demoStepOf: string;
  demoCapA: string; demoCapB: string; demoCapC: string; demoCapD: string; demoCapE: string; demoLinkConstitution: string; demoLinkJudiciary: string;
  whyLaw: string; whyMatched: string; whyNoMatched: string; whyLogicProvince: string; whyLogicTopic: string;
  topicWages: string; topicEviction: string; topicHarassment: string; whyStatusLabel: string; whyVersionLabel: string; whySourceLabel: string;
  reportIssueBtn: string; reportReasonLabel: string; reportNoteLabel: string; reportSubmit: string; reportCancel: string;
  reasonWrongLaw: string; reasonUnclear: string; reasonTranslation: string; reasonOther: string; reportThanks: string; reportLocalNote: string;
  issueQueueHeading: string; issueEmpty: string; issueResolve: string; exportChecklist: string;
  issueTime: string; issueQuestion: string; issueLanguage: string; issueCitations: string; issueNoteLabel: string;
  handoutTitle: string; handoutYourQuestion: string; handoutSummary: string; handoutScan: string; handoutVisit: string; qrAlt: string; handoutSource: string;
  evalEvidenceHeading: string; evalIntro: string; evalRun: string; evalRunning: string; evalPrintSheet: string; evalSheetTitle: string;
  evalRunAt: string; evalCorpusLine: string; evalCriterion: string; evalResultCol: string;
  critRetrieval: string; critAnswer: string; critClarity: string; critLanguage: string; critSafe: string;
  critRetrievalRule: string; critAnswerRule: string; critClarityRule: string; critLanguageRule: string; critSafeRule: string;
  evalScenarioCol: string; evalQuestionCol: string; evalLangCol: string; evalExpectedCol: string; evalRetrievedCol: string; evalPass: string; evalFail: string;
  evalExcluded: string; evalNoSource: string; evalExpectedOos: string; evalExpectedNoSrc: string; evalError: string; evalOverall: string;
}

export const UI: Record<Lang, UiStrings> = {
  en: {
    navAsk: "Ask", navConstitution: "Constitution", navLaws: "Laws", navJudiciary: "Judiciary", navSources: "Sources", navGlossary: "Glossary", navHelp: "Help", navPlans: "Plans", navResearch: "Research", navReview: "Review", navAbout: "About",
    largeText: "Large text", normalText: "Normal text", banner: "Legal information, not legal advice — every answer cites its official source.",
    consentKicker: "Before you start", consentTitle: "Legal information, not legal advice",
    consentB1a: "AdlAI is ", consentB1b: "not a lawyer", consentB2: "Answers cite verified official sources; always verify before acting.", consentB3: "High-risk cases are referred to licensed lawyers / legal aid.", consentB4: "No account is needed. Chat stays in your browser; nothing is sent to a server except, if you add your own API key, your question to that provider.",
    consentButton: "I understand — continue", consentNote: "Consent is stored only in your browser. You can clear history and stored data at any time on the Ask page.",
    heroKicker: "Formal Report Presentation · Live Platform", heroDesc: "An AI-Based Legal Information Assistant for Ordinary Citizens of Pakistan", heroRights: "Your rights, in your own words — English, Urdu and Roman Urdu.", heroVerified: "Verified-source mode is on by default: AdlAI retrieves official law first, then explains only that text with citations.", protoKicker: "Prototype · Ask, understand, act", inAction: "AdlAI in action",
    j1t: "1. Ask", j1d: "“Meri salary 2 mahinay se nahi mili…”", j2t: "2. Clarify", j2d: "2–3 follow-up questions", j3t: "3. Answer", j3d: "Plain language + exact provision cited", j4t: "4. Act", j4d: "Complaint route, documents, lawyer referral",
    forLabel: "For", pEmployee: "Employee", pEmployeeD: "Unpaid wages, deductions, harassment at work.", pTenant: "Tenant", pTenantD: "Eviction notice, rent receipts, utility cut-off.", pStudent: "Student", pStudentD: "Rights, information, harassment and legal-aid routes.", pBusiness: "Small business owner", pBusinessD: "Contracts, consumer duties and dispute routes.",
    describe: "Describe", analyse: "Analyse", explainGuide: "Explain + Guide", flowLine: "Describe → Analyse → Explain → Guide",
    describeProblem: "Describe your problem", placeholder: "My employer has not paid my salary…", askBtn: "Ask AdlAI", busy: "Checking verified sources…", voiceBtn: "Voice input", listening: "Listening…", newQuestion: "New question", clearHistory: "Clear history",
    voiceNote: "Voice uses your browser speech recognition (en-PK / ur-PK where supported); typing always works. Regional-language voice is on the roadmap.", voiceUnsupported: "Voice input is not supported in this browser. Please type your question.", errorGeneric: "Something went wrong while checking sources. Please try again.",
    clarifyHeading: "Analyse — a few quick questions", getCited: "Get cited answer",
    explain: "Explain", verifiedMode: "Verified-source mode", llmMode: "LLM-grounded (your key)", highRisk: "High-risk referral: ", caution: "Caution: ", getHelp: "Get help →", note: "Note:",
    citedHeading: "Cited provisions (official sources)", noProvision: "No verified provision was retrieved for this question.", openOfficial: "Open official text ↗", registry: "Registry", sourceChecked: "Source-checked", pendingReview: "Pending Hamna review",
    guideHeading: "Guide — next steps", docsHeading: "Documents checklist", disclaimerLabel: "Disclaimer:",
    helpful: "Helpful", notClear: "Not clear", thanks: "Thanks — feedback saved locally for team user-testing.", download: "Download answer (.txt)", print: "Print", exportFeedback: "Export feedback JSON",
    byokTitle: "Optional: use your own LLM key", byokBody1: "Default Verified-source mode needs no key. If you paste an OpenAI-compatible key, it stays in ", byokBodyStrong: "your browser only", byokBody2: " and is used with retrieved sources as grounding. Never commit keys to GitHub.",
    apiKey: "API key", baseUrl: "Base URL", model: "Model", saveBrowser: "Save in browser", removeKey: "Remove key",
    llmFallbackNote: "Your LLM key could not be used (check the key, base URL and model), so this is the verified-source summary.", byokSaved: "Saved in this browser.", byokRemoved: "Key removed from this browser.", byokInvalidUrl: "Base URL must be a valid https:// address (http://localhost is allowed for local models). Nothing was saved.", voiceError: "Voice input stopped with an error (microphone permission or recognition problem). Please type your question.",
    footerAbout: "An AI-Based Legal Information Assistant for Ordinary Citizens of Pakistan.", footerPrepared: "Prepared for Ms. Iqra Rafiq, Formal Report Writing, Department of Software Engineering, FAST NUCES. Team: Abdullah Tahir (CEO) · Talha Pasha (CTO) · Eman Fatima · Rabia · Hamna Faisal (Legal & Compliance).", footerPrivacy: "Privacy: no accounts, no server storage. Chat history, feedback, consent and any bring-your-own API key stay in your browser local storage and can be cleared on the Ask page.",
    recentHeading: "Recent questions (this browser only)", recentEmpty: "No questions yet in this browser.", coverage1: "Coverage: Constitution articles, major codes/acts and judiciary guidance — see ", coverageLink: "Laws registry", coverage2: " for exact coverage and pending items.", noSourceTag: "no source",
    demoStart: "Start demo", demoTitle: "Guided demo", demoNext: "Next", demoBack: "Back", demoExit: "Exit demo", demoFinish: "Finish", demoStepOf: "Step {current} of {total}",
    demoCapA: "Step 1 — Describe: the problem is written in your own words. AdlAI searches only verified official law.",
    demoCapB: "Step 2 — Analyse: AdlAI asks a few quick questions. Here Punjab, some evidence and 2 months are selected.",
    demoCapC: "Step 3 — Explain: the answer cites the exact law — see the Payment of Wages Act 1936 citation cards.",
    demoCapD: "Step 4 — Guide: follow the next steps and tick off the documents checklist.",
    demoCapE: "Demo complete. Explore the Constitution (Article 25) or find your forum with the Judiciary router — or ask your own question above.",
    demoLinkConstitution: "Constitution — Article 25", demoLinkJudiciary: "Judiciary router",
    whyLaw: "Why this law?", whyMatched: "Matched terms from your question:", whyNoMatched: "No direct term match — selected by the topic rules for your answers.",
    whyLogicProvince: "Selected for {topic} in {province}: province-specific law applies, so AdlAI used the {province} provision.",
    whyLogicTopic: "Selected for {topic}: your question matched this provision in the verified corpus.",
    topicWages: "unpaid wages", topicEviction: "eviction / tenancy", topicHarassment: "workplace harassment", whyStatusLabel: "Verification:", whyVersionLabel: "Version:", whySourceLabel: "Source:",
    reportIssueBtn: "Report an issue with this answer", reportReasonLabel: "Reason", reportNoteLabel: "Note (optional)", reportSubmit: "Submit report", reportCancel: "Cancel",
    reasonWrongLaw: "Wrong law", reasonUnclear: "Unclear", reasonTranslation: "Translation problem", reasonOther: "Other",
    reportThanks: "Thanks — your report was added to the review queue.", reportLocalNote: "Issues are stored only in this browser.",
    issueQueueHeading: "Issue queue (reported answers)", issueEmpty: "No reported issues in this browser yet.", issueResolve: "Resolve / remove", exportChecklist: "Export Hamna checklist (.md)",
    issueTime: "Time", issueQuestion: "Question", issueLanguage: "Language", issueCitations: "Citations", issueNoteLabel: "Note",
    handoutTitle: "Citizen handout", handoutYourQuestion: "Your question", handoutSummary: "What the law says (plain language)", handoutScan: "Scan to open AdlAI again", handoutVisit: "Visit AdlAI", qrAlt: "QR code linking to AdlAI", handoutSource: "Official source",
    evalEvidenceHeading: "Evaluation evidence", evalIntro: "Runs the evidence scenario set live through AdlAI's retrieval and answer pipeline and scores the five report criteria from the actual run. Nothing is pre-filled.", evalRun: "Run evaluation", evalRunning: "Running evaluation…", evalPrintSheet: "Print evaluation sheet", evalSheetTitle: "AdlAI evaluation evidence sheet",
    evalRunAt: "Run at", evalCorpusLine: "Corpus: {total} entries — {verified} verified (source-checked), {pending} pending legal review", evalCriterion: "Criterion", evalResultCol: "Result",
    critRetrieval: "Retrieval accuracy", critAnswer: "Answer accuracy", critClarity: "Clarity", critLanguage: "Language handling", critSafe: "Safe referral",
    critRetrievalRule: "Expected entry in top-3 retrieval (or correct exclusion / no-source behaviour)", critAnswerRule: "Expected Act cited (no citations for excluded / no-source cases)", critClarityRule: "Plain-language summary, steps and documents present", critLanguageRule: "Answer written in the scenario language (script / markers)", critSafeRule: "Disclaimer present; high-risk cases carry a referral / risk message or correct exclusion",
    evalScenarioCol: "Scenario", evalQuestionCol: "Question", evalLangCol: "Language", evalExpectedCol: "Expected provision", evalRetrievedCol: "Retrieved provision", evalPass: "Pass", evalFail: "Fail",
    evalExcluded: "Excluded (out of scope)", evalNoSource: "No verified source", evalExpectedOos: "Out-of-scope exclusion", evalExpectedNoSrc: "No-source fallback", evalError: "Evaluation failed to run. Please try again.", evalOverall: "Overall (all five criteria)"
  },
  ur: {
    navAsk: "پوچھیں", navConstitution: "آئین", navLaws: "قوانین", navJudiciary: "عدلیہ", navSources: "ماخذ", navGlossary: "لغت", navHelp: "مدد", navPlans: "منصوبے", navResearch: "تحقیق", navReview: "جائزہ", navAbout: "تعارف",
    largeText: "بڑا متن", normalText: "معمول کا متن", banner: "قانونی معلومات، قانونی مشورہ نہیں — ہر جواب اپنے سرکاری ماخذ کا حوالہ دیتا ہے۔",
    consentKicker: "شروع کرنے سے پہلے", consentTitle: "قانونی معلومات، قانونی مشورہ نہیں",
    consentB1a: "عدل اے آئی ", consentB1b: "وکیل نہیں ہے", consentB2: "جوابات تصدیق شدہ سرکاری ماخذ کا حوالہ دیتے ہیں؛ اقدام سے پہلے ہمیشہ تصدیق کریں۔", consentB3: "زیادہ خطرے والے معاملات لائسنس یافتہ وکیلوں/قانونی امداد کی طرف بھیجے جاتے ہیں۔", consentB4: "کسی اکاؤنٹ کی ضرورت نہیں۔ گفتگو آپ کے براؤزر میں رہتی ہے؛ سرور پر کچھ نہیں بھیجا جاتا سوائے اس کے کہ اگر آپ اپنی API کلید شامل کریں تو آپ کا سوال اس فراہم کنندہ کو جاتا ہے۔",
    consentButton: "میں سمجھتا ہوں — جاری رکھیں", consentNote: "رضامندی صرف آپ کے براؤزر میں محفوظ ہوتی ہے۔ آپ پوچھیں صفحے پر کسی بھی وقت تاریخ اور محفوظ ڈیٹا صاف کر سکتے ہیں۔",
    heroKicker: "رسمی رپورٹ پیشکش · لائیو پلیٹ فارم", heroDesc: "پاکستان کے عام شہریوں کے لیے مصنوعی ذہانت پر مبنی قانونی معلومات کا معاون", heroRights: "آپ کے حقوق، آپ کے اپنے الفاظ میں — انگریزی، اردو اور رومن اردو۔", heroVerified: "تصدیق شدہ ماخذ موڈ بطور ڈیفالٹ آن ہے: عدل اے آئی پہلے سرکاری قانون تلاش کرتا ہے، پھر صرف اسی متن کی حوالوں کے ساتھ وضاحت کرتا ہے۔", protoKicker: "نمونہ · پوچھیں، سمجھیں، عمل کریں", inAction: "عدل اے آئی عملی طور پر",
    j1t: "1۔ پوچھیں", j1d: "”میری تنخواہ 2 مہینے سے نہیں ملی…“", j2t: "2۔ وضاحت", j2d: "2–3 مزید سوالات", j3t: "3۔ جواب", j3d: "سادہ زبان + درست دفعہ کا حوالہ", j4t: "4۔ عمل", j4d: "شکایت کا راستہ، دستاویزات، وکیل کی طرف رہنمائی",
    forLabel: "کے لیے", pEmployee: "ملازم", pEmployeeD: "غیر ادا شدہ اجرت، کٹوتیاں، کام پر ہراسانی۔", pTenant: "کرایہ دار", pTenantD: "بے دخلی کا نوٹس، کرایہ کی رسیدیں، سہولت بندش۔", pStudent: "طالب علم", pStudentD: "حقوق، معلومات، ہراسانی اور قانونی امداد کے راستے۔", pBusiness: "چھوٹا کاروبار مالک", pBusinessD: "معاہدے، صارف کی ذمہ داریاں اور تنازعات کے راستے۔",
    describe: "بیان کریں", analyse: "تجزیہ", explainGuide: "وضاحت + رہنمائی", flowLine: "بیان کریں ← تجزیہ ← وضاحت ← رہنمائی",
    describeProblem: "اپنا مسئلہ بیان کریں", placeholder: "اپنا مسئلہ لکھیں…", askBtn: "عدل اے آئی سے پوچھیں", busy: "تصدیق شدہ ماخذ جانچے جا رہے ہیں…", voiceBtn: "آواز سے لکھیں", listening: "سن رہا ہے…", newQuestion: "نیا سوال", clearHistory: "تاریخ صاف کریں",
    voiceNote: "آواز آپ کے براؤزر کی تقریر شناخت (en-PK / ur-PK جہاں دستیاب ہو) استعمال کرتی ہے؛ لکھنا ہمیشہ کام کرتا ہے۔ علاقائی زبان کی آواز مستقبل کے منصوبے میں ہے۔", voiceUnsupported: "اس براؤزر میں آواز سے لکھنا دستیاب نہیں۔ براہ کرم اپنا سوال لکھیں۔", errorGeneric: "ماخذ جانچتے ہوئے کچھ غلط ہو گیا۔ براہ کرم دوبارہ کوشش کریں۔",
    clarifyHeading: "تجزیہ — چند فوری سوالات", getCited: "حوالے کے ساتھ جواب حاصل کریں",
    explain: "وضاحت", verifiedMode: "تصدیق شدہ ماخذ موڈ", llmMode: "ایل ایل ایم پر مبنی (آپ کی کلید)", highRisk: "زیادہ خطرے کی رہنمائی: ", caution: "احتیاط: ", getHelp: "مدد حاصل کریں ←", note: "نوٹ:",
    citedHeading: "حوالہ شدہ دفعات (سرکاری ماخذ)", noProvision: "اس سوال کے لیے کوئی تصدیق شدہ دفعہ نہیں ملی۔", openOfficial: "سرکاری متن کھولیں ↗", registry: "رجسٹری", sourceChecked: "ماخذ جانچا گیا", pendingReview: "حمنہ کے جائزے کے منتظر",
    guideHeading: "رہنمائی — اگلے اقدامات", docsHeading: "دستاویزات کی فہرست", disclaimerLabel: "اعلان:",
    helpful: "مفید", notClear: "واضح نہیں", thanks: "شکریہ — ٹیم کی صارف آزمائش کے لیے رائے مقامی طور پر محفوظ ہو گئی۔", download: "جواب ڈاؤن لوڈ کریں (.txt)", print: "پرنٹ کریں", exportFeedback: "رائے JSON برآمد کریں",
    byokTitle: "اختیاری: اپنی ایل ایل ایم کلید استعمال کریں", byokBody1: "ڈیفالٹ تصدیق شدہ ماخذ موڈ کو کسی کلید کی ضرورت نہیں۔ اگر آپ OpenAI مطابق کلید لگائیں تو وہ ", byokBodyStrong: "صرف آپ کے براؤزر میں", byokBody2: " رہتی ہے اور تلاش شدہ ماخذ کی بنیاد پر استعمال ہوتی ہے۔ کلیدیں کبھی GitHub پر نہ بھیجیں۔",
    apiKey: "API کلید", baseUrl: "بنیادی URL", model: "ماڈل", saveBrowser: "براؤزر میں محفوظ کریں", removeKey: "کلید ہٹائیں",
    llmFallbackNote: "آپ کی ایل ایل ایم کلید استعمال نہیں ہو سکی (کلید، بنیادی URL اور ماڈل جانچیں)، اس لیے یہ تصدیق شدہ ماخذ کا خلاصہ ہے۔", byokSaved: "اس براؤزر میں محفوظ ہو گئی۔", byokRemoved: "کلید اس براؤزر سے ہٹا دی گئی۔", byokInvalidUrl: "بنیادی URL درست https:// پتہ ہونا چاہیے (مقامی ماڈلز کے لیے http://localhost جائز ہے)۔ کچھ محفوظ نہیں ہوا۔", voiceError: "آواز سے لکھنا خرابی کے ساتھ رک گیا (مائیکروفون کی اجازت یا شناخت کا مسئلہ)۔ براہ کرم اپنا سوال لکھیں۔",
    footerAbout: "پاکستان کے عام شہریوں کے لیے مصنوعی ذہانت پر مبنی قانونی معلومات کا معاون۔", footerPrepared: "محترمہ اقراء رفیق، رسمی رپورٹ تحریر، شعبہ سافٹ ویئر انجینئرنگ، فاسٹ NUCES کے لیے تیار کردہ۔ ٹیم: عبداللہ طاہر (سی ای او) · طلحہ پاشا (سی ٹی او) · ایمان فاطمہ · رابعہ · حمنہ فیصل (قانونی و تعمیل)۔", footerPrivacy: "رازداری: کوئی اکاؤنٹ نہیں، سرور پر کوئی ذخیرہ نہیں۔ گفتگو کی تاریخ، رائے، رضامندی اور آپ کی API کلید آپ کے براؤزر میں رہتی ہے اور پوچھیں صفحے پر صاف کی جا سکتی ہے۔",
    recentHeading: "حالیہ سوالات (صرف اس براؤزر میں)", recentEmpty: "اس براؤزر میں ابھی کوئی سوال نہیں۔", coverage1: "کوریج: آئین کے آرٹیکلز، بڑے قوانین/ایکٹس اور عدلیہ کی رہنمائی — درست کوریج اور زیر التوا اشیاء کے لیے ", coverageLink: "قوانین کی رجسٹری", coverage2: " دیکھیں۔", noSourceTag: "کوئی ماخذ نہیں",
    demoStart: "ڈیمو شروع کریں", demoTitle: "رہنمائی والا ڈیمو", demoNext: "اگلا", demoBack: "واپس", demoExit: "ڈیمو بند کریں", demoFinish: "ختم کریں", demoStepOf: "مرحلہ {current} از {total}",
    demoCapA: "مرحلہ 1 — بیان کریں: مسئلہ آپ کے اپنے الفاظ میں لکھا گیا ہے۔ عدل اے آئی صرف تصدیق شدہ سرکاری قانون تلاش کرتا ہے۔",
    demoCapB: "مرحلہ 2 — تجزیہ: عدل اے آئی چند فوری سوالات پوچھتا ہے۔ یہاں پنجاب، کچھ ثبوت اور 2 مہینے منتخب کیے گئے ہیں۔",
    demoCapC: "مرحلہ 3 — وضاحت: جواب درست قانون کا حوالہ دیتا ہے — پیمنٹ آف ویجز ایکٹ 1936 کے حوالہ کارڈ دیکھیں۔",
    demoCapD: "مرحلہ 4 — رہنمائی: اگلے اقدامات پر عمل کریں اور دستاویزات کی فہرست پر نشان لگائیں۔",
    demoCapE: "ڈیمو مکمل ہو گیا۔ آئین (آرٹیکل 25) دیکھیں یا عدلیہ روٹر سے اپنا فورم تلاش کریں — یا اوپر اپنا سوال پوچھیں۔",
    demoLinkConstitution: "آئین — آرٹیکل 25", demoLinkJudiciary: "عدلیہ روٹر",
    whyLaw: "یہ قانون کیوں؟", whyMatched: "آپ کے سوال سے ملنے والے الفاظ:", whyNoMatched: "کوئی براہ راست لفظ نہیں ملا — آپ کے جوابات کے موضوعی اصولوں سے منتخب ہوا۔",
    whyLogicProvince: "{province} میں {topic} کے لیے منتخب ہوا: صوبائی قانون لاگو ہوتا ہے، اس لیے عدل اے آئی نے {province} کی دفعہ استعمال کی۔",
    whyLogicTopic: "{topic} کے لیے منتخب ہوا: آپ کا سوال تصدیق شدہ ذخیرے میں اس دفعہ سے ملا۔",
    topicWages: "غیر ادا شدہ اجرت", topicEviction: "بے دخلی / کرایہ داری", topicHarassment: "کام کی جگہ پر ہراسانی", whyStatusLabel: "تصدیق:", whyVersionLabel: "نسخہ:", whySourceLabel: "ماخذ:",
    reportIssueBtn: "اس جواب میں مسئلہ رپورٹ کریں", reportReasonLabel: "وجہ", reportNoteLabel: "نوٹ (اختیاری)", reportSubmit: "رپورٹ بھیجیں", reportCancel: "منسوخ کریں",
    reasonWrongLaw: "غلط قانون", reasonUnclear: "واضح نہیں", reasonTranslation: "ترجمے کا مسئلہ", reasonOther: "دیگر",
    reportThanks: "شکریہ — آپ کی رپورٹ جائزہ قطار میں شامل ہو گئی۔", reportLocalNote: "مسائل صرف اس براؤزر میں محفوظ ہوتے ہیں۔",
    issueQueueHeading: "مسائل کی قطار (رپورٹ شدہ جوابات)", issueEmpty: "اس براؤزر میں ابھی کوئی رپورٹ شدہ مسئلہ نہیں۔", issueResolve: "حل کریں / ہٹائیں", exportChecklist: "حمنہ چیک لسٹ برآمد کریں (.md)",
    issueTime: "وقت", issueQuestion: "سوال", issueLanguage: "زبان", issueCitations: "حوالے", issueNoteLabel: "نوٹ",
    handoutTitle: "شہری پرچہ", handoutYourQuestion: "آپ کا سوال", handoutSummary: "قانون کیا کہتا ہے (سادہ زبان میں)", handoutScan: "عدل اے آئی دوبارہ کھولنے کے لیے اسکین کریں", handoutVisit: "عدل اے آئی ملاحظہ کریں", qrAlt: "عدل اے آئی سے منسلک QR کوڈ", handoutSource: "سرکاری ماخذ",
    evalEvidenceHeading: "جائزے کے شواہد", evalIntro: "شواہد کے منظرنامے عدل اے آئی کی تلاش اور جواب کے عمل سے براہ راست چلائے جاتے ہیں اور رپورٹ کے پانچ معیار اصل نتائج سے گنے جاتے ہیں۔ کچھ بھی پہلے سے بھرا ہوا نہیں۔", evalRun: "جائزہ چلائیں", evalRunning: "جائزہ چل رہا ہے…", evalPrintSheet: "جائزہ شیٹ پرنٹ کریں", evalSheetTitle: "عدل اے آئی جائزہ شواہد شیٹ",
    evalRunAt: "چلانے کا وقت", evalCorpusLine: "ذخیرہ: {total} اندراجات — {verified} تصدیق شدہ (ماخذ جانچا گیا)، {pending} قانونی جائزے کے منتظر", evalCriterion: "معیار", evalResultCol: "نتیجہ",
    critRetrieval: "تلاش کی درستگی", critAnswer: "جواب کی درستگی", critClarity: "وضاحت", critLanguage: "زبان کی سمجھ", critSafe: "محفوظ رہنمائی",
    critRetrievalRule: "متوقع اندراج پہلی 3 تلاش میں (یا درست اخراج / بغیر ماخذ رویہ)", critAnswerRule: "متوقع ایکٹ کا حوالہ (اخراج / بغیر ماخذ میں کوئی حوالہ نہیں)", critClarityRule: "سادہ زبان خلاصہ، اقدامات اور دستاویزات موجود", critLanguageRule: "جواب منظرنامے کی زبان میں (رسم الخط / نشانیاں)", critSafeRule: "اعلان موجود؛ زیادہ خطرے میں رہنمائی / خطرے کا پیغام یا درست اخراج",
    evalScenarioCol: "منظرنامہ", evalQuestionCol: "سوال", evalLangCol: "زبان", evalExpectedCol: "متوقع دفعہ", evalRetrievedCol: "ملی ہوئی دفعہ", evalPass: "کامیاب", evalFail: "ناکام",
    evalExcluded: "خارج (دائرہ کار سے باہر)", evalNoSource: "کوئی تصدیق شدہ ماخذ نہیں", evalExpectedOos: "دائرہ کار سے باہر اخراج", evalExpectedNoSrc: "بغیر ماخذ جواب", evalError: "جائزہ چل نہیں سکا۔ براہ کرم دوبارہ کوشش کریں۔", evalOverall: "مجموعی (تمام پانچ معیار)"
  },
  roman: {
    navAsk: "Poochhen", navConstitution: "Aaeen", navLaws: "Qawaneen", navJudiciary: "Adliya", navSources: "Makhaz", navGlossary: "Lughat", navHelp: "Madad", navPlans: "Mansoobay", navResearch: "Tehqeeq", navReview: "Jaiza", navAbout: "Taaruf",
    largeText: "Bara text", normalText: "Aam text", banner: "Qanooni maloomat, qanooni mashwara nahi — har jawab apne sarkari makhaz ka hawala deta hai.",
    consentKicker: "Shuru karnay se pehle", consentTitle: "Qanooni maloomat, qanooni mashwara nahi",
    consentB1a: "AdlAI ", consentB1b: "wakeel nahi hai", consentB2: "Jawabat tasdeeq shuda sarkari makhaz ka hawala detay hain; iqdam se pehle hamesha tasdeeq karen.", consentB3: "Zyada khatray walay muamlat licensed wakeelon/qanooni imdad ki taraf bhejay jatay hain.", consentB4: "Kisi account ki zaroorat nahi. Guftagu aap ke browser mein rehti hai; server par kuch nahi bheja jata siwaye is ke ke agar aap apni API key shamil karen to aap ka sawal us provider ko jata hai.",
    consentButton: "Main samajhta hoon — jari rakhen", consentNote: "Razamandi sirf aap ke browser mein mehfooz hoti hai. Aap Ask page par kisi bhi waqt history aur mehfooz data saaf kar sakte hain.",
    heroKicker: "Formal Report Presentation · Live Platform", heroDesc: "Pakistan ke aam shehriyon ke liye AI par mabni qanooni maloomat ka muawin", heroRights: "Aap ke huqooq, aap ke apne alfaz mein — English, Urdu aur Roman Urdu.", heroVerified: "Tasdeeq shuda makhaz mode default par on hai: AdlAI pehle sarkari qanoon talash karta hai, phir sirf usi matan ki hawalon ke saath wazahat karta hai.", protoKicker: "Prototype · Poochhen, samjhen, amal karen", inAction: "AdlAI amli tor par",
    j1t: "1. Poochhen", j1d: "“Meri salary 2 mahinay se nahi mili…”", j2t: "2. Wazahat", j2d: "2–3 mazeed sawalat", j3t: "3. Jawab", j3d: "Saada zaban + durust dafa ka hawala", j4t: "4. Amal", j4d: "Shikayat ka rasta, dastavezat, wakeel ki taraf rehnumai",
    forLabel: "Ke liye", pEmployee: "Mulazim", pEmployeeD: "Ghair ada shuda ujrat, katautiyan, kaam par harasani.", pTenant: "Kirayadar", pTenantD: "Be-dakhli ka notice, kiraya ki raseeden, sahulat bandish.", pStudent: "Talib ilm", pStudentD: "Huqooq, maloomat, harasani aur qanooni imdad ke rastay.", pBusiness: "Chhota karobar malik", pBusinessD: "Muahiday, sarif ki zimma dariyan aur tanazaat ke rastay.",
    describe: "Bayan karen", analyse: "Tajzia", explainGuide: "Wazahat + Rehnumai", flowLine: "Bayan karen → Tajzia → Wazahat → Rehnumai",
    describeProblem: "Apna masla bayan karen", placeholder: "Meri salary 2 mahinay se nahi mili…", askBtn: "AdlAI se poochhen", busy: "Tasdeeq shuda makhaz janche ja rahe hain…", voiceBtn: "Awaz se likhen", listening: "Sun raha hai…", newQuestion: "Naya sawal", clearHistory: "History saaf karen",
    voiceNote: "Awaz aap ke browser ki speech recognition (en-PK / ur-PK jahan dastiyab ho) istemal karti hai; likhna hamesha kaam karta hai. Ilaqai zaban ki awaz mustaqbil ke mansoobay mein hai.", voiceUnsupported: "Is browser mein awaz se likhna dastiyab nahi. Barah-e-karam apna sawal likhen.", errorGeneric: "Makhaz janchte hue kuch ghalat ho gaya. Barah-e-karam dobara koshish karen.",
    clarifyHeading: "Tajzia — chand fori sawalat", getCited: "Hawalay ke saath jawab hasil karen",
    explain: "Wazahat", verifiedMode: "Tasdeeq shuda makhaz mode", llmMode: "LLM par mabni (aap ki key)", highRisk: "Zyada khatray ki rehnumai: ", caution: "Ehtiyat: ", getHelp: "Madad hasil karen →", note: "Note:",
    citedHeading: "Hawala shuda dafaat (sarkari makhaz)", noProvision: "Is sawal ke liye koi tasdeeq shuda dafa nahi mili.", openOfficial: "Sarkari matan kholen ↗", registry: "Registry", sourceChecked: "Makhaz jancha gaya", pendingReview: "Hamna ke jaizay ke muntazir",
    guideHeading: "Rehnumai — aglay iqdamat", docsHeading: "Dastavezat ki fehrist", disclaimerLabel: "Elaan:",
    helpful: "Mufeed", notClear: "Wazeh nahi", thanks: "Shukriya — team ki user testing ke liye raaye maqami tor par mehfooz ho gayi.", download: "Jawab download karen (.txt)", print: "Print karen", exportFeedback: "Raaye JSON baramad karen",
    byokTitle: "Ikhtiyari: apni LLM key istemal karen", byokBody1: "Default tasdeeq shuda makhaz mode ko kisi key ki zaroorat nahi. Agar aap OpenAI mutabiq key lagayen to woh ", byokBodyStrong: "sirf aap ke browser mein", byokBody2: " rehti hai aur talash shuda makhaz ki bunyad par istemal hoti hai. Keys kabhi GitHub par na bhejen.",
    apiKey: "API key", baseUrl: "Base URL", model: "Model", saveBrowser: "Browser mein mehfooz karen", removeKey: "Key hatayen",
    llmFallbackNote: "Aap ki LLM key istemal nahi ho saki (key, base URL aur model janchen), is liye yeh tasdeeq shuda makhaz ka khulasa hai.", byokSaved: "Is browser mein mehfooz ho gayi.", byokRemoved: "Key is browser se hata di gayi.", byokInvalidUrl: "Base URL durust https:// pata hona chahiye (maqami models ke liye http://localhost jaiz hai). Kuch mehfooz nahi hua.", voiceError: "Awaz se likhna kharabi ke saath ruk gaya (microphone ki ijazat ya recognition ka masla). Barah-e-karam apna sawal likhen.",
    footerAbout: "Pakistan ke aam shehriyon ke liye AI par mabni qanooni maloomat ka muawin.", footerPrepared: "Ms. Iqra Rafiq, Formal Report Writing, Department of Software Engineering, FAST NUCES ke liye tayyar karda. Team: Abdullah Tahir (CEO) · Talha Pasha (CTO) · Eman Fatima · Rabia · Hamna Faisal (Legal & Compliance).", footerPrivacy: "Razdari: koi account nahi, server par koi zakheera nahi. Guftagu ki history, raaye, razamandi aur aap ki API key aap ke browser mein rehti hai aur Ask page par saaf ki ja sakti hai.",
    recentHeading: "Haliya sawalat (sirf is browser mein)", recentEmpty: "Is browser mein abhi koi sawal nahi.", coverage1: "Coverage: Aaeen ke Articles, baray qawaneen/Acts aur adliya ki rehnumai — durust coverage aur pending ashya ke liye ", coverageLink: "Qawaneen ki registry", coverage2: " dekhen.", noSourceTag: "koi makhaz nahi",
    demoStart: "Demo shuru karen", demoTitle: "Rehnumai wala demo", demoNext: "Agla", demoBack: "Wapas", demoExit: "Demo band karen", demoFinish: "Khatam karen", demoStepOf: "Marhala {current} / {total}",
    demoCapA: "Step 1 — Bayan karen: masla aap ke apne alfaz mein likha gaya hai. AdlAI sirf tasdeeq shuda sarkari qanoon talash karta hai.",
    demoCapB: "Step 2 — Tajzia: AdlAI chand fori sawalat poochta hai. Yahan Punjab, kuch saboot aur 2 mahinay muntakhab kiye gaye hain.",
    demoCapC: "Step 3 — Wazahat: jawab durust qanoon ka hawala deta hai — Payment of Wages Act 1936 ke hawala card dekhen.",
    demoCapD: "Step 4 — Rehnumai: aglay iqdamat par amal karen aur dastavezat ki fehrist par nishan lagayen.",
    demoCapE: "Demo mukammal ho gaya. Aaeen (Article 25) dekhen ya Adliya router se apna forum talash karen — ya oopar apna sawal poochhen.",
    demoLinkConstitution: "Aaeen — Article 25", demoLinkJudiciary: "Adliya router",
    whyLaw: "Yeh qanoon kyun?", whyMatched: "Aap ke sawal se milnay walay alfaz:", whyNoMatched: "Koi barah-e-raast lafz nahi mila — aap ke jawabat ke mauzui usoolon se muntakhab hua.",
    whyLogicProvince: "{province} mein {topic} ke liye muntakhab hua: soobai qanoon lagu hota hai, is liye AdlAI ne {province} ki dafa istemal ki.",
    whyLogicTopic: "{topic} ke liye muntakhab hua: aap ka sawal tasdeeq shuda zakheeray mein is dafa se mila.",
    topicWages: "ghair ada shuda ujrat", topicEviction: "be-dakhli / kiraya daari", topicHarassment: "kaam ki jagah par harasani", whyStatusLabel: "Tasdeeq:", whyVersionLabel: "Version:", whySourceLabel: "Makhaz:",
    reportIssueBtn: "Is jawab mein masla report karen", reportReasonLabel: "Wajah", reportNoteLabel: "Note (ikhtiyari)", reportSubmit: "Report bhejen", reportCancel: "Mansookh karen",
    reasonWrongLaw: "Ghalat qanoon", reasonUnclear: "Wazeh nahi", reasonTranslation: "Tarjumay ka masla", reasonOther: "Deegar",
    reportThanks: "Shukriya — aap ki report jaiza qataar mein shamil ho gayi.", reportLocalNote: "Masail sirf is browser mein mehfooz hotay hain.",
    issueQueueHeading: "Masail ki qataar (report shuda jawabat)", issueEmpty: "Is browser mein abhi koi report shuda masla nahi.", issueResolve: "Hal karen / hatayen", exportChecklist: "Hamna checklist baramad karen (.md)",
    issueTime: "Waqt", issueQuestion: "Sawal", issueLanguage: "Zaban", issueCitations: "Hawalay", issueNoteLabel: "Note",
    handoutTitle: "Shehri parcha", handoutYourQuestion: "Aap ka sawal", handoutSummary: "Qanoon kya kehta hai (saada zaban mein)", handoutScan: "AdlAI dobara kholnay ke liye scan karen", handoutVisit: "AdlAI visit karen", qrAlt: "AdlAI se munsalik QR code", handoutSource: "Sarkari makhaz",
    evalEvidenceHeading: "Jaizay ke shawahid", evalIntro: "Shawahid ke manzar-namay AdlAI ki talash aur jawab ke amal se barah-e-raast chalaye jatay hain aur report ke paanch mayaar asal nataij se ginay jatay hain. Kuch bhi pehle se bhara hua nahi.", evalRun: "Jaiza chalayen", evalRunning: "Jaiza chal raha hai…", evalPrintSheet: "Jaiza sheet print karen", evalSheetTitle: "AdlAI jaiza shawahid sheet",
    evalRunAt: "Chalanay ka waqt", evalCorpusLine: "Zakheera: {total} entries — {verified} tasdeeq shuda (makhaz jancha gaya), {pending} qanooni jaizay ke muntazir", evalCriterion: "Mayaar", evalResultCol: "Natija",
    critRetrieval: "Talash ki durustagi", critAnswer: "Jawab ki durustagi", critClarity: "Wazahat", critLanguage: "Zaban ki samajh", critSafe: "Mehfooz rehnumai",
    critRetrievalRule: "Mutawaqqa entry pehli 3 talash mein (ya durust ikhraj / baghair makhaz rawaiya)", critAnswerRule: "Mutawaqqa Act ka hawala (ikhraj / baghair makhaz mein koi hawala nahi)", critClarityRule: "Saada zaban khulasa, iqdamat aur dastavezat mojood", critLanguageRule: "Jawab manzar-namay ki zaban mein (script / nishaniyan)", critSafeRule: "Elaan mojood; zyada khatray mein rehnumai / khatray ka paigham ya durust ikhraj",
    evalScenarioCol: "Manzar-nama", evalQuestionCol: "Sawal", evalLangCol: "Zaban", evalExpectedCol: "Mutawaqqa dafa", evalRetrievedCol: "Mili hui dafa", evalPass: "Kamiyab", evalFail: "Nakam",
    evalExcluded: "Kharij (daira-e-kaar se bahar)", evalNoSource: "Koi tasdeeq shuda makhaz nahi", evalExpectedOos: "Daira-e-kaar se bahar ikhraj", evalExpectedNoSrc: "Baghair makhaz jawab", evalError: "Jaiza chal nahi saka. Barah-e-karam dobara koshish karen.", evalOverall: "Majmooi (tamam paanch mayaar)"
  }
};
