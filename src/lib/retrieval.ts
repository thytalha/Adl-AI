import { CorpusEntry } from "@/data/corpus";
import { ALL_ENTRIES as CORPUS } from "@/data/allEntries";
const SYNONYMS: Record<string, string[]> = {
  salary: ["wages"], tankhwa: ["wages","salary"], tankha: ["wages"], mahinay: ["wages","month"], mahina: ["month"], mahinon: ["month"],
  mili: ["wages"], "تنخواہ": ["wages","salary"], "مہینے": ["month"],
  kiraya: ["rent"], kirayadar: ["tenant"], makaan: ["rent"], ghar: ["rent","eviction"], nikala: ["eviction"], khali: ["eviction"], karwa: ["eviction"], bina: ["notice"],
  landlord: ["rent","eviction"], evict: ["eviction"], evicted: ["eviction"], "کرایہ": ["rent"], "مکان": ["rent"], "دخلی": ["eviction"],
  haras: ["harassment"], harasan: ["harassment"], harasani: ["harassment"], tang: ["harassment"], pareshan: ["harassment"], "ہراسانی": ["harassment"],
  boss: ["harassment","workplace"], office: ["workplace"], naukri: ["wages"], nokri: ["wages"], paisay: ["wages"], payment: ["wages"], unpaid: ["wages"],
  shikayat: ["complaint","harassment"], mohtasib: ["ombudsperson"], committee: ["inquiry"],
  // wages variants
  tankhah: ["wages","salary"], tankhwaah: ["wages","salary"], tankhaah: ["wages","salary"], ujrat: ["wages"], katauti: ["deduction","wages"],
  // rent / eviction
  "کرایہ دار": ["tenant","rent"], "مالک مکان": ["landlord","rent"], "بے دخلی": ["eviction"], "نوٹس": ["notice"],
  malik: ["landlord"], "malik makaan": ["landlord","rent"], bedakhli: ["eviction"],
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
  dhoka: ["cheating","fraud","dhoka"], chori: ["theft","chori"], kharab: ["defective","kharab","consumer"], refund: ["refund","consumer"], scam: ["cheating","fraud"]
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
export interface Scored { entry: CorpusEntry; score: number; matched: string[]; }
export function retrieve(query: string, topK = 3): Scored[] {
  const qtf = new Map<string, number>();
  for (const t of tokenize(query)) qtf.set(t, (qtf.get(t) || 0) + 1);
  return CORPUS.map((entry, i) => {
    const dtf = new Map<string, number>();
    for (const t of DOCS[i]) dtf.set(t, (dtf.get(t) || 0) + 1);
    let score = 0; const matched: string[] = [];
    const kw = entry.keywords.map(k => k.toLowerCase());
    for (const [t, qc] of qtf) {
      const dc = dtf.get(t) || 0;
      if (dc > 0) { score += qc * (1 + Math.log(dc)) * idf(t); matched.push(t); }
      if (kw.includes(t)) score += 2.5 * idf(t);
    }
    return { entry, score: Math.round(score * 100) / 100, matched };
  }).sort((a, b) => b.score - a.score).slice(0, topK);
}
export const NO_SOURCE_THRESHOLD = 3.0;
