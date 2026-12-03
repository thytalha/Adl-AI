import { useEffect, useState } from "react";
import { ALL_ENTRIES } from "@/data/allEntries";
import { runEvaluation, corpusIntegrity } from "@/lib/evaluate";
import { storeGet, storeSet, parseStoredObject } from "@/lib/storage";
export default function Review() {
  const [evalRes, setEvalRes] = useState<any>(null); const [running, setRunning] = useState(false); const [evalError, setEvalError] = useState("");
  const [decisions, setDecisions] = useState<Record<string, string>>(() => parseStoredObject(storeGet("adlai-review-decisions")));
  const [filter, setFilter] = useState("all");
  useEffect(() => { storeSet("adlai-review-decisions", JSON.stringify(decisions)); }, [decisions]);
  async function run() {
    setRunning(true); setEvalError("");
    try { setEvalRes(await runEvaluation()); }
    catch { setEvalError("Evaluation failed to run. Please try again."); }
    finally { setRunning(false); }
  }
  const integrity = corpusIntegrity();
  const list = ALL_ENTRIES.filter(e => filter === "all" || (filter === "pending" ? e.verification_status !== "verified_source_checked" : e.verification_status === "verified_source_checked"));
  const counts = { approved: 0, correction: 0, reject: 0, pending: 0 };
  for (const e of ALL_ENTRIES) { const d = decisions[e.id]; if (d === "approved") counts.approved++; else if (d === "needs-correction") counts.correction++; else if (d === "reject") counts.reject++; else counts.pending++; }
  function exportDecisions() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(decisions, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = "hamna-review-decisions.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div><p className="kicker">Review layer · Hamna Faisal, Legal &amp; Compliance</p><h1 className="text-3xl font-bold text-forest-800">Legal review &amp; evaluation</h1>
  <p className="mt-2">Legal checking is independent from the software: Hamna verifies sources and version dates; the software only retrieves what the corpus contains.</p>
  <section className="card p-5 mt-4"><h2 className="font-bold text-xl">Three evaluation stages (report §3.5)</h2><ol className="list-decimal ps-5 mt-2 space-y-1"><li>Verify texts against official sources and record version dates.</li><li>Build the MVP on the verified corpus.</li><li>Test with realistic questions and improve.</li></ol>
  <h3 className="font-bold mt-4">Five criteria (Table 3)</h3><ul className="list-disc ps-5 mt-1"><li>Retrieval accuracy — correct provisions retrieved?</li><li>Answer accuracy — correct, no unsupported claims?</li><li>Clarity — understandable without legal training?</li><li>Language handling — equal in English, Urdu, Roman Urdu?</li><li>Safe referral — high-risk cases directed to professionals?</li></ul>
  <p className="text-sm mt-2">Pass rule: right provision cited + no unsupported claims + sensible next step.</p>
  <button className="btn-primary mt-3" onClick={run} disabled={running}>{running ? "Running…" : "Run in-browser evaluation"}</button>
  {evalError && <p role="alert" className="mt-3 p-3 rounded-lg bg-red-50 border border-red-300 text-sm">{evalError}</p>}
  {evalRes && <div className="mt-4"><p className="font-bold">Result: {evalRes.passed}/{evalRes.total} passed</p><div className="grid md:grid-cols-5 gap-2 mt-2">{Object.entries(evalRes.byCriterion).map(([k, v]: any) => <div key={k} className="bg-forest-100 rounded-lg p-3"><p className="font-bold text-sm">{k}</p><p>{v.passed}/{v.total}</p></div>)}</div>
  <div className="overflow-x-auto mt-3"><table className="w-full text-sm"><thead><tr className="text-left"><th className="p-2">Case</th><th className="p-2">Criterion</th><th className="p-2">Top entry</th><th className="p-2">Result</th></tr></thead><tbody>{evalRes.results.map((r: any) => <tr key={r.id} className="border-t"><td className="p-2">{r.id}</td><td className="p-2">{r.criterion}</td><td className="p-2">{r.topEntry}</td><td className="p-2 font-bold">{r.pass ? "✓ Pass" : "✗ Fail"}</td></tr>)}</tbody></table></div><p className="text-xs mt-2">{evalRes.passRule}</p></div>}
  <p className="text-sm mt-3">Corpus integrity: {integrity.passed}/{integrity.total} entries have official-domain URL + version date + status.</p></section>
  <section className="card p-5 mt-4"><div className="flex flex-wrap gap-2 items-center"><h2 className="font-bold text-xl">Corpus verification table</h2>{["all", "verified", "pending"].map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`chip ${filter === f ? "!bg-forest-800 !text-white" : ""}`}>{f}</button>)}<button className="chip" onClick={exportDecisions}>Export review decisions JSON</button></div>
  <p className="text-sm mt-2">Hamna decisions: {counts.approved} approved · {counts.correction} needs correction · {counts.reject} rejected · {counts.pending} not reviewed (of {ALL_ENTRIES.length} entries).</p>
  <div className="overflow-x-auto mt-3"><table className="w-full text-sm"><thead><tr className="text-left"><th className="p-2">Entry</th><th className="p-2">Provision</th><th className="p-2">Status</th><th className="p-2">Hamna decision</th></tr></thead><tbody>{list.map(e => <tr key={e.id} className={`border-t ${e.verification_status !== "verified_source_checked" ? "bg-amber-50" : ""}`}><td className="p-2"><strong>{e.id}</strong><br />{e.title}</td><td className="p-2">{e.act_name} — {e.section_number}<br /><a className="underline" href={e.source_url} target="_blank" rel="noreferrer">official ↗</a></td><td className="p-2">{e.verification_status}<br />{e.version_date}</td><td className="p-2"><select aria-label={`Decision for ${e.id}`} className="border rounded p-1" value={decisions[e.id] || ""} onChange={ev => setDecisions({ ...decisions, [e.id]: ev.target.value })}><option value="">Not reviewed</option><option value="approved">Approved</option><option value="needs-correction">Needs correction</option><option value="reject">Reject</option></select></td></tr>)}</tbody></table></div></section></div>;
}
