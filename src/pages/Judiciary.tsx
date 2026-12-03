import { useState } from "react";
import { Link } from "react-router-dom";
const ROUTES: Record<string, { forum: string; next: string; appeal: string }> = {
  "Wages claim": { forum: "Authority under Payment of Wages Act s.15 (Labour Department route)", next: "Written demand, then s.15 claim within 3 years.", appeal: "Labour Court within 30 days (s.17)." },
  "Eviction / rent": { forum: "Punjab: Rent Tribunal · Sindh: Rent Controller · KP/Balochistan: local Rent Controller/lawyer (pending verified text)", next: "Keep agreement/receipts; respond to notice in writing; do not vacate under force.", appeal: "Sindh: District Judge in 30 days; Punjab: as per 2009 Act — confirm with lawyer." },
  "Workplace harassment": { forum: "Inquiry Committee or Ombudsperson (s.8 choice)", next: "Written complaint with evidence; note 3/7/30-day inquiry timelines.", appeal: "Ombudsperson within 30 days (s.6)." },
  "Criminal complaint (FIR)": { forum: "Police station (SHO) → Magistrate/criminal court", next: "FIR under CrPC s.154 for cognizable offences; preserve evidence.", appeal: "Bail/remand through Magistrate/Sessions/High Court with a lawyer." },
  "Civil suit / injunction": { forum: "Civil Judge / District Court (High Court original side where applicable)", next: "Plaint + Order XXXIX injunction if urgent restraint needed.", appeal: "Appeal from decree under CPC s.96 to District Judge/High Court by value." },
  "Family matter": { forum: "Family Court (exclusive Schedule jurisdiction); Union Council for talaq/maintenance certificates", next: "MFLO notice/Arbitration Council or Family Court plaint — with a family lawyer.", appeal: "As provided by Family Courts Act — confirm route with counsel." },
  "Fundamental rights / government action": { forum: "High Court under Article 199; Supreme Court Article 184(3) for public-importance rights questions", next: "Use ordinary remedy first; then constitutional petition through a High Court advocate.", appeal: "Supreme Court routes as per Constitution — senior counsel required." },
  "Consumer complaint": { forum: "Punjab: District Consumer Court / Deputy Commissioner (Authority)", next: "Written complaint to seller, then Consumer Council guidance, then claim.", appeal: "As per provincial consumer law — confirm with counsel." },
  "Cybercrime": { forum: "FIA Cyber Crime (investigation) + PECA designated court; PTA for content removal (s.21(3))", next: "Preserve digital evidence; report promptly; secure accounts.", appeal: "Through PECA court process with counsel." }
};
export default function Judiciary() {
  const [type, setType] = useState("Wages claim"); const [prov, setProv] = useState("Punjab"); const [urgent, setUrgent] = useState("No");
  const r = ROUTES[type];
  const provNote = type === "Consumer complaint" && prov !== "Punjab"
    ? `Consumer law is provincial. The forum above is Punjab's verified route; in ${prov}, confirm your provincial consumer court / authority with counsel — AdlAI has not verified ${prov} consumer text yet.`
    : type === "Eviction / rent" && (prov === "Khyber Pakhtunkhwa" || prov === "Balochistan" || prov === "Islamabad / ICT")
    ? `${prov} rent text is pending Hamna's verification in AdlAI, so no section numbers are claimed — take your agreement and receipts to a local lawyer / Rent Controller.`
    : null;
  return <div><p className="kicker">Judiciary of Pakistan</p><h1 className="text-3xl font-bold text-forest-800">Courts, forums and filing routes</h1>
  <p className="mt-2">Article 175 establishes the Supreme Court, High Courts and other courts established by law; no court has jurisdiction except as conferred by the Constitution or law. The 27th Amendment (2025) added the Federal Constitutional Court — Hamna's review layer tracks the current text; ordinary citizens still start in district-level forums below.</p>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">Court hierarchy</h2>
  <div className="flex flex-col items-center gap-2 mt-3 text-center">
    {["Federal Constitutional Court (constitutional matters, 27th Amendment) · Supreme Court of Pakistan (apex appeals, Arts. 184–188)", "Federal Shariat Court (Ch. 3A) · High Courts — Lahore, Sindh, Peshawar, Balochistan, Islamabad (Art. 199 writs, appeals, supervision)", "District & Sessions Courts · District Judge (civil appeals) · Rent Tribunals/Controllers · Family Courts · Consumer Courts", "Civil Judges · Magistrates (criminal) · Union Council Arbitration Councils (family) · Labour Authorities"].map((t, i) => <div key={t} className={`w-full max-w-2xl rounded-xl p-3 font-semibold ${i === 0 ? "bg-forest-800 text-white" : "bg-forest-100"}`}>{t}{i < 3 && <div aria-hidden="true">↓</div>}</div>)}
  </div><p className="text-sm mt-3">Sources: Constitution Part VII (official text); Supreme Court of Pakistan (scp.gov.pk); High Court official sites. Pecuniary thresholds for appeals vary by province — confirm before filing.</p></section>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">Which court for my case?</h2>
  <div className="grid md:grid-cols-3 gap-3 mt-3">
    <label className="font-bold text-sm">Case type<select className="w-full border rounded-lg p-2 mt-1" value={type} onChange={e => setType(e.target.value)}>{Object.keys(ROUTES).map(k => <option key={k}>{k}</option>)}</select></label>
    <label className="font-bold text-sm">Province<select className="w-full border rounded-lg p-2 mt-1" value={prov} onChange={e => setProv(e.target.value)}>{["Punjab", "Sindh", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad / ICT"].map(p => <option key={p}>{p}</option>)}</select></label>
    <label className="font-bold text-sm">Urgent / safety risk?<select className="w-full border rounded-lg p-2 mt-1" value={urgent} onChange={e => setUrgent(e.target.value)}><option>No</option><option>Yes — immediate</option></select></label>
  </div>
  <div className="bg-forest-100 rounded-xl p-4 mt-4" role="status"><p><strong>Forum ({prov}):</strong> {r.forum}</p><p className="mt-1"><strong>Next step:</strong> {r.next}</p><p className="mt-1"><strong>Appeal route:</strong> {r.appeal}</p>{provNote && <p className="mt-2 text-sm bg-gold-100 rounded-lg p-2"><strong>Province note:</strong> {provNote}</p>}{urgent.startsWith("Yes") && <p className="mt-2 font-bold text-red-800">Urgent: if safety is at risk, call police 15 and contact a lawyer today. For injunctions/bail/remand, same-day counsel matters.</p>}</div>
  <button className="chip mt-3" onClick={() => { setType("Wages claim"); setProv("Punjab"); setUrgent("No"); }}>Reset router</button>
  <p className="text-sm mt-3">Filing basics: certified copies, court fee under your provincial schedule (deficiency can be cured with court permission), limitation periods differ by claim — never wait. Supreme Court certified copies: apply at the Information Desk with CNIC (official SC notice). <Link className="underline font-bold" to="/help">Free legal-aid routes →</Link></p></section></div>;
}
