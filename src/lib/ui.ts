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
    recentHeading: "Recent questions (this browser only)", recentEmpty: "No questions yet in this browser.", coverage1: "Coverage: Constitution articles, major codes/acts and judiciary guidance — see ", coverageLink: "Laws registry", coverage2: " for exact coverage and pending items.", noSourceTag: "no source"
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
    recentHeading: "حالیہ سوالات (صرف اس براؤزر میں)", recentEmpty: "اس براؤزر میں ابھی کوئی سوال نہیں۔", coverage1: "کوریج: آئین کے آرٹیکلز، بڑے قوانین/ایکٹس اور عدلیہ کی رہنمائی — درست کوریج اور زیر التوا اشیاء کے لیے ", coverageLink: "قوانین کی رجسٹری", coverage2: " دیکھیں۔", noSourceTag: "کوئی ماخذ نہیں"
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
    recentHeading: "Haliya sawalat (sirf is browser mein)", recentEmpty: "Is browser mein abhi koi sawal nahi.", coverage1: "Coverage: Aaeen ke Articles, baray qawaneen/Acts aur adliya ki rehnumai — durust coverage aur pending ashya ke liye ", coverageLink: "Qawaneen ki registry", coverage2: " dekhen.", noSourceTag: "koi makhaz nahi"
  }
};
