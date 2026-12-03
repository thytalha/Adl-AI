import type { Lang } from "@/data/corpus";

// Scenario chips are explicitly labelled with their language, so clicking
// one intentionally switches the UI to that language.
export const CHIPS: { label: string; q: string; lang: Lang }[] = [
  { label: "Unpaid wages (English)", q: "My employer has not paid my salary for two months. What can I do?", lang: "en" },
  { label: "Salary nahi mili (Roman Urdu)", q: "Meri salary 2 mahinay se nahi mili. Main kya kar sakta hoon?", lang: "roman" },
  { label: "Eviction (Roman Urdu)", q: "Mera landlord bina notice ke ghar khali karwa raha hai.", lang: "roman" },
  { label: "Workplace harassment (English)", q: "I am facing harassment at my workplace. Where can I complain?", lang: "en" },
  { label: "تنخواہ نہیں ملی (اردو)", q: "میری تنخواہ دو مہینے سے نہیں ملی", lang: "ur" },
  { label: "Cyber stalking (English)", q: "Someone is stalking me online and posting my photo without consent.", lang: "en" },
  { label: "Article 25 equality (English)", q: "What does Article 25 of the Constitution say about equality?", lang: "en" }
];

// Personas must NEVER change the UI language. Each persona carries an
// example question in every language; clicking submits the example in the
// language the user already selected.
export const PERSONAS: { key: "pEmployee" | "pTenant" | "pStudent" | "pBusiness"; q: Record<Lang, string> }[] = [
  {
    key: "pEmployee",
    q: {
      en: "My employer has not paid my salary for two months. What can I do?",
      ur: "میری تنخواہ دو مہینے سے نہیں ملی، میں کیا کروں؟",
      roman: "Meri salary 2 mahinay se nahi mili. Main kya kar sakta hoon?"
    }
  },
  {
    key: "pTenant",
    q: {
      en: "My landlord is forcing me to vacate my rented house without notice.",
      ur: "میرا مالک مکان بغیر نوٹس کے گھر خالی کروا رہا ہے، میں کیا کروں؟",
      roman: "Mera landlord bina notice ke ghar khali karwa raha hai."
    }
  },
  {
    key: "pStudent",
    q: {
      en: "What does Article 25 of the Constitution say about equality?",
      ur: "آئین کا آرٹیکل 25 برابری کے بارے میں کیا کہتا ہے؟",
      roman: "Aaeen ka Article 25 barabari ke baare mein kya kehta hai?"
    }
  },
  {
    key: "pBusiness",
    q: {
      en: "What makes a valid contract under the Contract Act?",
      ur: "کنٹریکٹ ایکٹ کے تحت درست معاہدہ کیسے بنتا ہے؟",
      roman: "Contract Act ke tehat durust muahida kaise banta hai?"
    }
  }
];
