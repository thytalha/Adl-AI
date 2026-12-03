import type { Lang } from "@/data/corpus";

const ROMAN_MARKERS = new Set([
  "nahi", "hai", "hain", "mera", "meri", "mujhe", "aap", "kya", "kaise", "kab",
  "kahan", "kyun", "chahiye", "sakta", "sakti", "mili", "gaya", "gayi", "karna",
  "karo", "bhi", "aur", "wala", "wali", "mein", "par", "se", "ko", "ne", "ka",
  "ki", "ke", "tha", "thi", "hoga", "karen", "batao", "samjhao"
]);

// Detects the language of free-typed text so AdlAI answers in the user's
// own language even if the UI toggle is still on English.
// Urdu/Arabic-script letters >= 30% of all letters -> 'ur'.
// Otherwise, >= 3 distinct Roman Urdu markers -> 'roman'. Else 'en'.
export function detectLanguage(text: string): Lang {
  const letters = text.match(/\p{L}/gu) || [];
  if (letters.length > 0) {
    const urduLetters = letters.filter(ch => /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(ch)).length;
    if (urduLetters / letters.length >= 0.3) return "ur";
  }
  const words = new Set(text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean));
  let markers = 0;
  for (const w of words) if (ROMAN_MARKERS.has(w)) markers++;
  if (markers >= 3) return "roman";
  return "en";
}
