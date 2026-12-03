import { CORPUS, CorpusEntry } from "@/data/corpus";
import { PROVISIONS } from "@/data/provisions";
import { CRIMINAL_PROVISIONS } from "@/data/provisions-criminal";
import { ARTICLE_DETAILS, CONSTITUTION_SOURCE } from "@/data/constitution";

export const CONSTITUTION_ENTRIES: CorpusEntry[] = ARTICLE_DETAILS.map(a => ({
  id: `const-art-${a.article.toLowerCase()}`,
  topic: a.article === "25" || a.article === "14" ? "harassment" : "unpaid-wages",
  title: `Constitution Article ${a.article} — ${a.heading}`,
  keywords: ["constitution", "article", a.article, a.heading.toLowerCase(), ...(a.article === "199" ? ["writ", "habeas", "high court", "petition"] : []), ...(a.article === "25" ? ["equality", "discrimination", "barabar"] : []), ...(a.article === "10" ? ["arrest", "detention", "giraftar", "magistrate"] : []), ...(a.article === "19" ? ["speech", "expression", "press", "defamation"] : []), ...(a.article === "19A" ? ["information", "rti", "maloomat"] : [])],
  summary_en: `${a.official_text} Plain meaning: ${a.plain_en} ${a.citizen_use}`,
  summary_ur: a.plain_ur, summary_roman: a.plain_roman,
  steps_en: [a.citizen_use, "Read the official text via the source link.", "Consult a licensed lawyer before filing anything."],
  steps_ur: [a.citizen_use_ur, "ماخذ کے لنک کے ذریعے سرکاری متن پڑھیں۔", "کچھ بھی دائر کرنے سے پہلے لائسنس یافتہ وکیل سے مشورہ کریں۔"], steps_roman: [a.citizen_use_roman, "Source link ke zariye sarkari matan parhen.", "Kuch bhi darj karne se pehle licensed wakeel se mashwara karen."],
  documents_en: ["CNIC copy", "Relevant orders/notices"], documents_ur: ["شناختی کارڈ کی نقل", "متعلقہ احکامات/نوٹس"], documents_roman: ["CNIC copy", "Mutaliqa orders/notices"],
  risk_flags: ["lawyer-referral"],
  source_name: CONSTITUTION_SOURCE.name, provision_label: `Article ${a.article}`, source_url: CONSTITUTION_SOURCE.url,
  version_date: CONSTITUTION_SOURCE.version, verified_by: "Source-checked 2026-12-03; final legal sign-off: Hamna Faisal",
  verification_status: "verified_source_checked", act_name: "Constitution of the Islamic Republic of Pakistan, 1973", section_number: `Article ${a.article}`
}));

export const ALL_ENTRIES: CorpusEntry[] = [...CORPUS, ...PROVISIONS, ...CRIMINAL_PROVISIONS, ...CONSTITUTION_ENTRIES];
export function entryCategory(e: CorpusEntry): string {
  if (e.id.startsWith("const-")) return "Constitution";
  if (e.id.startsWith("wages-")) return "Labour";
  if (e.id.startsWith("tenancy-")) return "Tenancy";
  if (e.id.startsWith("harassment-")) return "Labour";
  if (e.id.startsWith("peca-")) return "Cyber";
  if (e.id.startsWith("crpc-") || e.id.startsWith("ppc-")) return "Criminal";
  if (e.id.startsWith("mflo-") || e.id.startsWith("family-") || e.id.startsWith("guardians-")) return "Family";
  if (e.id.startsWith("punjab-consumer")) return "Consumer";
  if (e.id.includes("legal-aid") || e.id.includes("dlec")) return "Bar / Legal Aid";
  return "Civil";
}
