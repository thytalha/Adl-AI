import { CorpusEntry } from "@/data/corpus";
import { ALL_ENTRIES as CORPUS } from "@/data/allEntries";
const SYNONYMS: Record<string, string[]> = {
  salary: ["wages","unpaid"], tankhwa: ["wages","salary"], tankha: ["wages"], mahinay: ["wages","month"], mahina: ["month"], mahinon: ["month"],
  mili: ["wages"], "تنخواہ": ["wages","salary"], "مہینے": ["month"],
  kiraya: ["rent"], kirayadar: ["tenant"], makaan: ["rent"], ghar: ["rent","eviction"], nikala: ["eviction"], khali: ["eviction"], karwa: ["eviction"], bina: ["notice"],
  landlord: ["rent","eviction"], evict: ["eviction"], evicted: ["eviction"], "کرایہ": ["rent"], "مکان": ["rent"], "دخلی": ["eviction"],
  haras: ["harassment"], harasan: ["harassment"], harasani: ["harassment"], tang: ["harassment"], pareshan: ["harassment"], "ہراسانی": ["harassment"],
  office: ["workplace"], naukri: ["wages"], nokri: ["wages"], paisay: ["wages"], payment: ["wages"], unpaid: ["wages"],
  // everyday wages wording (employer/factory/workers, not-paid phrasings)
  employer: ["wages","workplace"], employee: ["wages"], factory: ["wages","mazdoor","workplace"], worker: ["wages","mazdoor"], workers: ["wages","mazdoor"], mazdoor: ["wages"],
  "factory owner": ["wages","mazdoor"], "not paid": ["wages"], "not paying": ["wages"], "salary nahi": ["wages"], "tankhwa rok": ["wages"], rok: ["wages"],
  // everyday harassment wording (touching/comments/jokes/messages at work)
  coworker: ["workplace","harassment"], colleague: ["workplace","harassment"], manager: ["workplace","harassment"], senior: ["workplace","harassment"],
  touches: ["harassment"], touching: ["harassment"], touched: ["harassment"], comments: ["harassment"], body: ["harassment"],
  "dirty jokes": ["harassment"], "bad messages": ["harassment"], jokes: ["harassment"], whatsapp: ["online"],
  blackmail: ["stalking","cyber"], blackmailing: ["stalking","cyber"], blackmailed: ["stalking","cyber"],
  shikayat: ["complaint","harassment"], mohtasib: ["ombudsperson"], committee: ["inquiry"],
  // wages variants
  tankhah: ["wages","salary"], tankhwaah: ["wages","salary"], tankhaah: ["wages","salary"], ujrat: ["wages"], katauti: ["deduction","wages"],
  // rent / eviction
  "کرایہ دار": ["tenant","rent"], "مالک مکان": ["landlord","rent"], "بے دخلی": ["eviction"], "نوٹس": ["notice"],
  malik: ["landlord"], "malik makaan": ["landlord","rent"], bedakhli: ["eviction"],
  // everyday eviction wording (owner/evacuate/vacate/leave phrasings citizens actually type)
  owner: ["landlord","rent"], evacuate: ["eviction","vacate"], evacuating: ["eviction","vacate"], evacuation: ["eviction","vacate"],
  vacate: ["eviction","vacate"], vacating: ["eviction","vacate"], vacated: ["eviction","vacate"],
  building: ["premises"], house: ["rent"], home: ["rent"], flat: ["rent"], apartment: ["rent"], premises: ["rent","premises"],
  "leave house": ["eviction"], "leave building": ["eviction"], "leave home": ["eviction"], "leave flat": ["eviction"], "leave apartment": ["eviction"],
  occupied: ["possession","title"], occupation: ["possession","title"], encroached: ["possession","title"], encroachment: ["possession","title"], illegal: ["title"], illegally: ["title"], job: ["wages"], "notice period": ["wages","salary"], resign: ["wages"], resignation: ["wages"],
  "kick out": ["eviction"], "kicked out": ["eviction"], "throw out": ["eviction"], "thrown out": ["eviction"], "forced out": ["eviction"], "force out": ["eviction"],
  nikal: ["eviction"], nikalna: ["eviction"], nikaalna: ["eviction"], chhodna: ["eviction"], chorna: ["eviction"], "ghar chhodna": ["eviction"], "ghar chorna": ["eviction"],
  "نکال": ["eviction"], "نکالا": ["eviction"], "چھوڑ": ["eviction"],
  // cyber
  "تصویر": ["photo","cyber","stalking"], "پیچھا": ["stalking","cyber"], "آن لائن": ["online","cyber"], "اجازت": ["consent","cyber"], "دھمکی": ["threat","intimidation"], "بدنام": ["defamation","stalking","cyber"], "سائبر": ["cyber"], "موبائل": ["phone","cyber"],
  tasveer: ["photo","cyber","stalking"], peecha: ["stalking","cyber"], online: ["online","cyber"], ijazat: ["consent","cyber"], badnam: ["defamation","stalking"], dhamki: ["threat","intimidation"], photo: ["photo","cyber"],
  // police / FIR / arrest / bail / remand
  "پولیس": ["police","fir"], "تھانہ": ["thana","fir","police"], "رپورٹ": ["report","fir"], "گرفتار": ["arrest","giraftar"], "گرفتاری": ["arrest"], "ضمانت": ["bail","zamanat"], "حوالات": ["remand","custody","detention"], "ریمانڈ": ["remand"],
  giraftar: ["arrest","giraftar"], giraftari: ["arrest"], zamanat: ["bail","zamanat"], thana: ["thana","fir"], hirasat: ["remand","custody"],
  // family
  "طلاق": ["talaq","divorce"], "خلع": ["khula","dissolution"], "بچوں": ["custody","child"], "حضانت": ["custody","hizanat"], "نان نفقہ": ["maintenance","nafaqa"], "نفقہ": ["maintenance","nafaqa"], "بیوی": ["wife","maintenance"],
  talaq: ["talaq","divorce"], khula: ["khula","dissolution"], bache: ["custody","child","bacha"], bachay: ["custody","child"], kharcha: ["maintenance","kharcha"], biwi: ["wife","maintenance"],
  // property / contract / civil
  "جائیداد": ["property","ownership"], "قبضہ": ["possession","property"], "معاہدہ": ["contract","agreement","muahida"], "عدالت": ["court"], "اپیل": ["appeal"], "ڈگری": ["decree"], "فیصلہ": ["decree","faisla"],
  jaidad: ["property","ownership"], qabza: ["possession","property"], muahida: ["contract","muahida"], adalat: ["court"], appeal: ["appeal"], faisla: ["decree","faisla"], notice: ["notice"],
  // constitution
  "آرٹیکل": ["article"], "برابری": ["equality","barabar"], "آئین": ["constitution"], "حقوق": ["rights","equality"], "کنٹریکٹ": ["contract"],
  barabari: ["equality","barabar"], aaeen: ["constitution"], huqooq: ["rights","equality"],
  // crime / consumer
  "دھوکہ": ["cheating","fraud","dhoka"], "چوری": ["theft","chori"], "صارف": ["consumer"], "خراب": ["defective","kharab","consumer"], "رقم واپس": ["refund","consumer"], "مار پیٹ": ["hurt","assault"], "زخم": ["hurt","injury"],
  dhoka: ["cheating","fraud","dhoka"], chori: ["theft","chori"], kharab: ["defective","kharab","consumer"], refund: ["refund","consumer"], scam: ["cheating","fraud"],
  // common misspellings / spelling variants (targets are existing corpus keywords)
  sallery: ["wages","salary"], selery: ["wages","salary"], sallary: ["wages","salary"], salry: ["wages","salary"],
  tankhwaa: ["wages","salary"], tankhwah: ["wages","salary"], tankhawa: ["wages","salary"], maheena: ["month"], maheenay: ["month"],
  makan: ["rent"], kiraye: ["rent"], kiraaya: ["rent"], kirayaa: ["rent"], kiraaye: ["rent"], kiraydaar: ["tenant","rent"], kiraayadar: ["tenant","rent"], khaali: ["eviction"], nikaala: ["eviction"],
  nokari: ["wages"], naukari: ["wages"], naokri: ["wages"],
  harasment: ["harassment"], harrassment: ["harassment"], harrasment: ["harassment"], harasement: ["harassment"],
  girftari: ["arrest"], girftaari: ["arrest"], giraftaari: ["arrest"], girftaar: ["arrest"],
  zamanaat: ["bail","zamanat"], zamaanat: ["bail","zamanat"],
  talaaq: ["talaq","divorce"], talaak: ["talaq","divorce"], talak: ["talaq","divorce"], khulla: ["khula","dissolution"],
  shikayaat: ["complaint","harassment"], shikait: ["complaint"], thanaa: ["thana","fir"], thaana: ["thana","fir"], polise: ["police","fir"],
  muaahida: ["contract","muahida"], muahda: ["contract","muahida"], adalaat: ["court"], adaalat: ["court"],
  kabza: ["possession","property"], jaidaad: ["property","ownership"], dhokha: ["cheating","fraud","dhoka"], choori: ["theft","chori"], bachcha: ["custody","child","bacha"]
};
const STOP = new Set(["a","an","the","i","me","my","do","does","how","what","in","on","of","to","for","is","are","can","could","please","another","this","that","with","without","ke","ka","ki","hai","hoon","main","mera","meri","se","ne","ko","par","aur","bhi","kya",
  // Urdu function words (summary_ur is indexed, so these must not score)
  "کا","کی","کے","ہے","ہیں","میں","سے","کو","نے","اور","بھی","یہ","وہ","اس","ایک","پر","تو","جو","کیا","کیسے","کہاں","کب","کیوں","مجھے","میرا","میری","آپ","ہو","ہوں","تھا","تھی","گا","گی","گے","لیے","نہیں","کر","کرتا","کرتی","رہا","رہی","گیا","گئی","ہوتا","ہوتی","چاہیے","سکتا","سکتی","اگر","مگر","یا","ان","انہیں","اسے","اپنے","اپنی","اپنا","کچھ","کوئی","ہر","جب","تب","اب","بہت","زیادہ","کم","ساتھ","بعد","پہلے","درمیان","تک","ذریعے","طور","وجہ","بارے","متعلق","والا","والی","والے","لئے","دیا","دی","دیں","گیا","کرنا","کرنے","ہوگا","ہوگی","رہے","رہا","چاہتا","چاہتی"]);
export function tokenize(text: string, expand = true): string[] {
  const raw = text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(t => t && !STOP.has(t));
  if (!expand) return raw;
  const out: string[] = [];
  for (const t of raw) { out.push(t); const s = SYNONYMS[t]; if (s) out.push(...s); }
  // multi-word synonym keys (e.g. "malik makaan", "رقم واپس") match on bigrams
  for (let i = 0; i + 1 < raw.length; i++) { const s = SYNONYMS[`${raw[i]} ${raw[i + 1]}`]; if (s) out.push(...s); }
  return out;
}
// Documents are indexed WITHOUT synonym expansion: expansion is a query-side
// bridge (Urdu/Roman query -> English keywords). Expanding documents too
// makes unrelated entries share tokens (e.g. every "muahida" doc gains
// "contract") and leaks steps across topics.
function docTokens(e: CorpusEntry) { return tokenize([e.title, e.topic, e.keywords.join(" "), e.summary_en, e.summary_ur, e.summary_roman, e.provision_label, e.act_name].join(" "), false); }
const DOCS = CORPUS.map(docTokens);
const DF = new Map<string, number>();
for (const d of DOCS) for (const t of new Set(d)) DF.set(t, (DF.get(t) || 0) + 1);
const N = DOCS.length;
const idf = (t: string) => Math.log((N + 1) / ((DF.get(t) || 0) + 1)) + 1;
// --- Spelling-tolerant query expansion (Roman Urdu misspellings) ---
// Vocabulary for exact-match detection and fuzzy targets: every doc token,
// every entry-keyword token, and every single-word synonym key. Multi-word
// synonym keys/keywords are not added as whole strings (a lone constituent
// token is not an exact synonym hit); their constituent tokens already enter
// through the doc token set because keywords are indexed.
const VOCAB = new Set<string>(DF.keys());
for (const e of CORPUS) for (const k of e.keywords) for (const t of k.toLowerCase().split(/\s+/)) if (t) VOCAB.add(t);
for (const k of Object.keys(SYNONYMS)) if (!k.includes(" ")) VOCAB.add(k);
// Fuzzy-derived terms contribute at half weight so an exact match always
// outranks a guessed one; fuzzy matching runs only for query tokens that
// would otherwise contribute nothing (no exact vocabulary hit, no synonym).
const FUZZY_WEIGHT = 0.5;
function levenshtein(a: string, b: string, max: number): number {
  const ac = [...a], bc = [...b];
  let prev = Array.from({ length: bc.length + 1 }, (_, j) => j);
  for (let i = 1; i <= ac.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= bc.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ac[i - 1] === bc[j - 1] ? 0 : 1));
      if (cur[j] < rowMin) rowMin = cur[j];
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[bc.length];
}
const fuzzyCache = new Map<string, string[]>();
function fuzzyMatches(t: string): string[] {
  const cached = fuzzyCache.get(t);
  if (cached) return cached;
  const out: string[] = [];
  if (t.length >= 5) {
    const maxDist = t.length >= 8 ? 2 : 1;
    const hits: { term: string; dist: number }[] = [];
    for (const v of VOCAB) {
      if (Math.abs(v.length - t.length) > maxDist) continue;
      const d = levenshtein(t, v, maxDist);
      if (d >= 1 && d <= maxDist) hits.push({ term: v, dist: d });
    }
    hits.sort((x, y) => x.dist - y.dist || x.term.localeCompare(y.term));
    for (const h of hits) out.push(h.term);
  }
  fuzzyCache.set(t, out);
  return out;
}
// Weighted query terms: exact tokens and their synonym expansions weigh 1
// per occurrence (identical to the previous qtf counts); fuzzy expansions
// of otherwise-dead tokens weigh FUZZY_WEIGHT. A fuzzy hit on a synonym key
// also pulls in that key's expansions, mirroring the exact path at half
// weight. Fuzzy terms are deduped per source token so near-duplicate
// vocabulary entries (e.g. salary/sallery/salry) cannot stack a single
// misspelling into more weight than the exact spelling would carry.
function queryWeights(query: string): Map<string, number> {
  const raw = tokenize(query, false);
  const weights = new Map<string, number>();
  const add = (t: string, w: number) => weights.set(t, (weights.get(t) || 0) + w);
  for (const t of raw) {
    add(t, 1);
    const s = SYNONYMS[t];
    if (s) { for (const x of s) add(x, 1); }
    else if (!VOCAB.has(t)) {
      const fuzzyTerms = new Set<string>();
      for (const m of fuzzyMatches(t)) {
        fuzzyTerms.add(m);
        const ms = SYNONYMS[m];
        if (ms) for (const x of ms) fuzzyTerms.add(x);
      }
      for (const x of fuzzyTerms) add(x, FUZZY_WEIGHT);
    }
  }
  // multi-word synonym keys (e.g. "malik makaan", "رقم واپس") match on bigrams
  for (let i = 0; i + 1 < raw.length; i++) { const s = SYNONYMS[`${raw[i]} ${raw[i + 1]}`]; if (s) for (const x of s) add(x, 1); }
  return weights;
}
export interface Scored { entry: CorpusEntry; score: number; matched: string[]; }
export function retrieve(query: string, topK = 3): Scored[] {
  const qtf = queryWeights(query);
  return CORPUS.map((entry, i) => {
    const dtf = new Map<string, number>();
    for (const t of DOCS[i]) dtf.set(t, (dtf.get(t) || 0) + 1);
    let score = 0; const matched: string[] = [];
    const kw = entry.keywords.map(k => k.toLowerCase());
    for (const [t, qc] of qtf) {
      const dc = dtf.get(t) || 0;
      if (dc > 0) { score += qc * (1 + Math.log(dc)) * idf(t); matched.push(t); }
      // keyword boost scales with term weight capped at 1: exact terms
      // (qc >= 1) keep the full boost, fuzzy-only terms get half.
      if (kw.includes(t)) score += 2.5 * idf(t) * Math.min(1, qc);
    }
    return { entry, score: Math.round(score * 100) / 100, matched };
  }).sort((a, b) => b.score - a.score).slice(0, topK);
}
export const NO_SOURCE_THRESHOLD = 3.0;
