import { useState } from "react";
import { GLOSSARY } from "@/data/glossary";
const EXTRA = [
  { term: "cognizable offence", en: "An offence where police may arrest without warrant and register an FIR (CrPC s.154/54).", ur: "قابل دست اندازی جرم — پولیس بغیر وارنٹ گرفتار کر سکتی ہے اور FIR درج ہوتی ہے۔", roman: "Qabil-e-dast-andazi jurm — police baghair warrant giraftar kar sakti hai aur FIR darj hoti hai." },
  { term: "injunction", en: "A court order restraining a party from an act until the case is decided (CPC Order XXXIX).", ur: "حکم امتناعی — مقدمے کے فیصلے تک کسی عمل سے روکنے کا عدالتی حکم۔", roman: "Hukm-e-imtinai — muqadmay ke faislay tak kisi amal se roknay ka adalati hukm." },
  { term: "decree", en: "The formal expression of a civil court's decision; appeals lie from decrees (CPC s.96).", ur: "ڈگری — دیوانی عدالت کے فیصلے کی رسمی شکل؛ اپیل ڈگری سے ہوتی ہے۔", roman: "Degree — dewani adalat ke faislay ki rasmi shakal; appeal degree se hoti hai." },
  { term: "appeal", en: "Asking a higher court to review a lower court's decree/order within limitation.", ur: "اپیل — نچلی عدالت کے فیصلے پر اعلیٰ عدالت سے نظرثانی کی درخواست۔", roman: "Appeal — nichli adalat ke faislay par aala adalat se nazar-e-sani ki darkhwast." },
  { term: "revision", en: "Higher-court review of a subordinate court's jurisdictional error (CPC s.115 family).", ur: "نظرثانی — ماتحت عدالت کی اختیاری غلطی پر اعلیٰ عدالت کا جائزہ۔", roman: "Nazar-e-sani — matehat adalat ki ikhtiyari ghalti par aala adalat ka jaiza." },
  { term: "writ petition", en: "High Court petition under Article 199 to enforce rights / correct unlawful public action.", ur: "رٹ درخواست — آرٹیکل 199 کے تحت ہائی کورٹ درخواست۔", roman: "Writ darkhwast — Article 199 ke tehat High Court darkhwast." },
  { term: "habeas corpus", en: "High Court direction to produce a detained person and justify the detention (Art. 199).", ur: "حبس بے جا — قیدی کو پیش کر کے حراست کی وجہ بتانے کا حکم۔", roman: "Habs-e-beja — qaidi ko pesh kar ke hirasat ki wajah batanay ka hukm." },
  { term: "maintenance", en: "Financial support for wife/children; MFLO s.9 and Family Court routes.", ur: "نان نفقہ — بیوی/بچوں کے اخراجات؛ MFLO سیکشن 9 اور فیملی کورٹ راستے۔", roman: "Naan nafaqa — biwi/bachon ke ikhrajat; MFLO Section 9 aur Family Court rastay." },
  { term: "khula", en: "Dissolution of marriage sought by the wife through the Family Court.", ur: "خلع — بیوی کی درخواست پر فیملی کورٹ سے شادی کی تحلیل۔", roman: "Khula — biwi ki darkhwast par Family Court se shadi ki tehleel." },
  { term: "limitation", en: "The legal deadline to file; late cases must be dismissed (Limitation Act s.3).", ur: "میعاد — مقدمہ دائر کرنے کی قانونی آخری مدت۔", roman: "Miaad — muqadma darj karnay ki qanooni aakhri muddat." }
];
export default function Glossary() {
  const [q, setQ] = useState(""); const all = [...GLOSSARY, ...EXTRA];
  const list = all.filter(g => (g.term + " " + g.en + " " + g.ur + " " + g.roman).toLowerCase().includes(q.toLowerCase()));
  return <div><p className="kicker">Language handling · Report §3.2.2</p><h1 className="text-3xl font-bold text-forest-800">Legal glossary</h1>
  <p className="mt-2">Plain meanings in English, Urdu and Roman Urdu. Dotted-underlined terms in chat answers show these meanings on hover/tap.</p>
  <input aria-label="Search glossary" className="border rounded-lg p-2 w-full mt-4" placeholder="Search FIR, bail, notice, writ…" value={q} onChange={e => setQ(e.target.value)} />
  <p className="text-sm mt-2">{list.length} terms shown</p>
  {list.length === 0 ? <p className="text-sm mt-2">No glossary term matches “{q}”. Try FIR, bail, notice or writ.</p> :
  <div className="grid md:grid-cols-2 gap-3 mt-3">{list.map(g => <article key={g.term} className="card p-4"><h3 className="font-bold serif text-lg">{g.term}</h3><p className="mt-1" dir="ltr">{g.en}</p><p className="mt-1 rtl text-right">{g.ur}</p><p className="mt-1 text-sm text-gray-700" dir="ltr">{g.roman}</p></article>)}</div>}</div>;
}
