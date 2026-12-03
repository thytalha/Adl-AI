import { CorpusEntry } from "@/data/corpus";
import { ALL_ENTRIES as CORPUS } from "@/data/allEntries";
const SYNONYMS: Record<string, string[]> = {
  salary: ["wages"], tankhwa: ["wages","salary"], tankha: ["wages"], mahinay: ["wages","month"], mahina: ["month"], mahinon: ["month"],
  mili: ["wages"], nahi: ["wages"], "تنخواہ": ["wages","salary"], "مہینے": ["month"], "نہیں": ["wages"],
  kiraya: ["rent"], kirayadar: ["tenant"], makaan: ["rent"], ghar: ["rent","eviction"], nikala: ["eviction"], khali: ["eviction"], karwa: ["eviction"], bina: ["notice"],
  landlord: ["rent","eviction"], evict: ["eviction"], evicted: ["eviction"], "کرایہ": ["rent"], "مکان": ["rent"], "دخلی": ["eviction"],
  haras: ["harassment"], harasan: ["harassment"], harasani: ["harassment"], tang: ["harassment"], pareshan: ["harassment"], "ہراسانی": ["harassment"],
  boss: ["harassment","workplace"], office: ["workplace"], naukri: ["wages"], nokri: ["wages"], paisay: ["wages"], payment: ["wages"], unpaid: ["wages"],
  shikayat: ["complaint","harassment"], mohtasib: ["ombudsperson"], committee: ["inquiry"]
};
const STOP = new Set(["a","an","the","i","me","my","do","does","how","what","in","on","of","to","for","is","are","can","could","please","another","this","that","with","without","ke","ka","ki","hai","hoon","main","mera","meri","se","ne","ko","par","aur","bhi","kya"]);
export function tokenize(text: string): string[] {
  const raw = text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(t => t && !STOP.has(t));
  const out: string[] = [];
  for (const t of raw) { out.push(t); const s = SYNONYMS[t]; if (s) out.push(...s); }
  return out;
}
function docTokens(e: CorpusEntry) { return tokenize([e.title, e.topic, e.keywords.join(" "), e.summary_en, e.summary_roman, e.provision_label, e.act_name].join(" ")); }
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
