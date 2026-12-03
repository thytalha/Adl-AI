import { Link } from "react-router-dom";
export default function Help() {
  return <div><p className="kicker">Guide step · Lawyer referral</p><h1 className="text-3xl font-bold text-forest-800">Get human help</h1>
  <p className="mt-2">AdlAI gives information and points you to people who can act for you. No phone numbers or addresses are listed here because contacts change — use the official directories linked below.</p>
  <div className="grid md:grid-cols-2 gap-3 mt-4">
    {[
      ["Licensed lawyer", "For court drafting, representation, bail, writs and complex family/property/criminal matters. Verify enrolment through your provincial Bar Council.", "https://www.pakistanbarcouncil.org/supreme-court/free-legal-aid", "Pakistan Bar Council ↗"],
      ["Free legal aid — Pakistan Bar Council", "Central Free Legal Aid Committee for indigent litigants (Legal Practitioners & Bar Councils Act s.13(1)(la); Rules 1999).", "https://www.pakistanbarcouncil.org/supreme-court/free-legal-aid", "Apply for free legal aid ↗"],
      ["District Legal Empowerment Committees", "District-level legal assistance network of the Law and Justice Commission of Pakistan. Find your district in the live directory.", "https://ljcp.gov.pk/Detail/MDg1NWU3M2QtYTBkMS00MWRiLWJlYWMtZTlhMDNiN2RkNTM4", "LJCP DLEC directory ↗"],
      ["Labour Department / Wage Authority", "For unpaid wages: district Labour Department and the s.15 Authority. Bring contract, payslips and bank records.", "/laws", "See wage laws in registry"],
      ["Rent Controller / Rent Tribunal", "For eviction: Punjab Rent Tribunal, Sindh Rent Controller; other provinces — local Rent Controller office with agreement and receipts.", "/judiciary", "Which court? →"],
      ["Workplace harassment forums", "Inquiry Committee or Ombudsperson (s.8). For immediate danger call police 15.", "/sources", "Harassment sources →"],
      ["Police & cybercrime", "Emergencies: police 15. Cyber stalking/hacking: preserve evidence and report to FIA Cyber Crime; PTA removal under PECA s.21(3).", "/sources", "PECA entries →"],
      ["University law clinics & legal-aid organisations", "Law clinics and legal-aid organisations can review documents and refer cases. AdlAI lists categories only and makes no claims about any organisation's services.", "/plans", "Partnership model →"]
    ].map(([t, d, href, label]) => <article key={t} className="card p-4"><h3 className="font-bold">{t}</h3><p className="text-sm mt-1">{d}</p>{href.startsWith("http") ? <a className="underline font-bold" href={href} target="_blank" rel="noreferrer">{label}</a> : <Link className="underline font-bold" to={href}>{label}</Link>}</article>)}
  </div>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">What AdlAI will not do</h2><ul className="list-disc pl-5 mt-2"><li>Draft court documents or represent you.</li><li>Predict case outcomes or promise results.</li><li>Conduct complex criminal defence, family or property cases — it gives information and refers you to a lawyer.</li></ul></section></div>;
}
