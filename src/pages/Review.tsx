import { useEffect, useState } from "react";
import { ALL_ENTRIES } from "@/data/allEntries";
import { runEvaluation, corpusIntegrity, runEvidenceEvaluation, CRITERION_KEYS, EvidenceRun } from "@/lib/evaluate";
import { DISCLAIMERS } from "@/data/corpus";
import { storeGet, storeSet, parseStoredObject } from "@/lib/storage";
import { UI, useLang } from "@/lib/ui";
import { IssueRecord, loadIssues, removeIssue } from "@/lib/issues";
export default function Review() {
  const { lang } = useLang();
  const t = UI[lang];
  const [evalRes, setEvalRes] = useState<any>(null); const [running, setRunning] = useState(false); const [evalError, setEvalError] = useState("");
  const [sheet, setSheet] = useState<EvidenceRun | null>(null); const [sheetRunning, setSheetRunning] = useState(false); const [sheetError, setSheetError] = useState("");
  const [decisions, setDecisions] = useState<Record<string, string>>(() => parseStoredObject(storeGet("adlai-review-decisions")));
  const [filter, setFilter] = useState("all");
  const [issues, setIssues] = useState<IssueRecord[]>(() => loadIssues());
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
  async function runSheet() {
    setSheetRunning(true); setSheetError("");
    try { setSheet(await runEvidenceEvaluation()); }
    catch { setSheetError(t.evalError); }
    finally { setSheetRunning(false); }
  }
  const critLabel: Record<string, string> = { retrieval: t.critRetrieval, answer: t.critAnswer, clarity: t.critClarity, language: t.critLanguage, safe: t.critSafe };
  const critRule: Record<string, string> = { retrieval: t.critRetrievalRule, answer: t.critAnswerRule, clarity: t.critClarityRule, language: t.critLanguageRule, safe: t.critSafeRule };
  const reasonLabel = (r: string) => r === "wrong-law" ? t.reasonWrongLaw : r === "unclear" ? t.reasonUnclear : r === "translation" ? t.reasonTranslation : r === "other" ? t.reasonOther : r;
  function resolveIssue(id: string) { setIssues(removeIssue(id)); }
  function exportChecklist() {
    const pending = ALL_ENTRIES.filter(e => e.verification_status !== "verified_source_checked");
    const verifiedCount = ALL_ENTRIES.length - pending.length;
    const lines: string[] = [
      "# AdlAI — Hamna legal-review checklist",
      "",
      `Generated: ${new Date().toISOString()}`,
      "",
      `Evaluation summary: ${ALL_ENTRIES.length} corpus entries — ${verifiedCount} verified (source-checked), ${pending.length} pending legal review; ${issues.length} reported issue(s) in this browser's queue.`,
      "",
      "## Pending legal-review entries",
      ""
    ];
    if (pending.length === 0) lines.push("- (none)");
    for (const e of pending) lines.push(`- **${e.id}** — ${e.act_name} — ${e.provision_label} — ${e.source_name} — ${e.source_url} (version: ${e.version_date})`);
    lines.push("", "## Reported issues (this browser)", "");
    if (issues.length === 0) lines.push("- (none reported)");
    for (const i of issues) lines.push(`- [${i.timestamp}] ${i.reason} — "${i.question}" (language: ${i.language}) — citations: ${i.citation_entry_ids.join(", ") || "(none)"}${i.note ? ` — note: ${i.note}` : ""}`);
    lines.push("");
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/markdown" }));
    const a = document.createElement("a"); a.href = url; a.download = "adlai-hamna-checklist.md";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div><div className={sheet ? "no-print" : ""}><p className="kicker">Review layer · Hamna Faisal, Legal &amp; Compliance</p><h1 className="text-3xl font-bold text-forest-800">Legal review &amp; evaluation</h1>
  <p className="mt-2">Legal checking is independent from the software: Hamna verifies sources and version dates; the software only retrieves what the corpus contains.</p></div>
  <section className={`card p-5 mt-4 ${sheet ? "no-print" : ""}`}><h2 className="font-bold text-xl">Three evaluation stages (report §3.5)</h2><ol className="list-decimal ps-5 mt-2 space-y-1"><li>Verify texts against official sources and record version dates.</li><li>Build the MVP on the verified corpus.</li><li>Test with realistic questions and improve.</li></ol>
  <h3 className="font-bold mt-4">Five criteria (Table 3)</h3><ul className="list-disc ps-5 mt-1"><li>Retrieval accuracy — correct provisions retrieved?</li><li>Answer accuracy — correct, no unsupported claims?</li><li>Clarity — understandable without legal training?</li><li>Language handling — equal in English, Urdu, Roman Urdu?</li><li>Safe referral — high-risk cases directed to professionals?</li></ul>
  <p className="text-sm mt-2">Pass rule: right provision cited + no unsupported claims + sensible next step.</p>
  <button className="btn-primary mt-3" onClick={run} disabled={running}>{running ? "Running…" : "Run in-browser evaluation"}</button>
  {evalError && <p role="alert" className="mt-3 p-3 rounded-lg bg-red-50 border border-red-300 text-sm">{evalError}</p>}
  {evalRes && <div className="mt-4"><p className="font-bold">Result: {evalRes.passed}/{evalRes.total} passed</p><div className="grid md:grid-cols-5 gap-2 mt-2">{Object.entries(evalRes.byCriterion).map(([k, v]: any) => <div key={k} className="bg-forest-100 rounded-lg p-3"><p className="font-bold text-sm">{k}</p><p>{v.passed}/{v.total}</p></div>)}</div>
  <div className="overflow-x-auto mt-3"><table className="w-full text-sm"><thead><tr className="text-left"><th className="p-2">Case</th><th className="p-2">Criterion</th><th className="p-2">Top entry</th><th className="p-2">Result</th></tr></thead><tbody>{evalRes.results.map((r: any) => <tr key={r.id} className="border-t"><td className="p-2">{r.id}</td><td className="p-2">{r.criterion}</td><td className="p-2">{r.topEntry}</td><td className="p-2 font-bold">{r.pass ? "✓ Pass" : "✗ Fail"}</td></tr>)}</tbody></table></div><p className="text-xs mt-2">{evalRes.passRule}</p></div>}
  <p className="text-sm mt-3">Corpus integrity: {integrity.passed}/{integrity.total} entries have official-domain URL + version date + status.</p></section>
  <section className="card p-5 mt-4 eval-section" dir={lang === "ur" ? "rtl" : undefined}>
  <h2 className={`font-bold text-xl ${sheet ? "no-print" : ""}`}>{t.evalEvidenceHeading}</h2>
  <p className="text-sm mt-2 no-print">{t.evalIntro}</p>
  <div className="flex flex-wrap gap-2 mt-3 no-print">
    <button className="btn-primary" onClick={runSheet} disabled={sheetRunning}>{sheetRunning ? t.evalRunning : t.evalRun}</button>
    {sheet && <button className="chip" onClick={() => window.print()}>{t.evalPrintSheet}</button>}
  </div>
  {sheetError && <p role="alert" className="mt-3 p-3 rounded-lg bg-red-50 border border-red-300 text-sm no-print">{sheetError}</p>}
  {sheet && (
    <div className="eval-sheet mt-4 border rounded-xl p-4 bg-white">
      <p className="font-bold serif text-2xl text-forest-800">AdlAI</p>
      <p className="italic serif text-gold-600">Apna Haq, Apni Zabaan Mein</p>
      <h3 className="font-bold text-lg mt-1">{t.evalSheetTitle}</h3>
      <p className="text-sm mt-1"><strong>{t.evalRunAt}:</strong> {new Date(sheet.evaluatedAt).toLocaleString()} · {sheet.evaluatedAt}</p>
      <p className="text-sm">{t.evalCorpusLine.replace("{total}", String(sheet.corpus.total)).replace("{verified}", String(sheet.corpus.verified)).replace("{pending}", String(sheet.corpus.pending))}</p>
      <div className="overflow-x-auto mt-3"><table className="w-full text-sm eval-criteria" aria-label={t.evalCriterion}>
        <thead><tr><th className="p-2 text-start">{t.evalCriterion}</th><th className="p-2 text-start">{t.evalResultCol}</th></tr></thead>
        <tbody>
          {CRITERION_KEYS.map(k => <tr key={k} className="border-t"><td className="p-2"><strong>{critLabel[k]}</strong> — <span className="text-xs">{critRule[k]}</span></td><td className="p-2 font-bold">{sheet.byCriterion[k].passed}/{sheet.byCriterion[k].total}</td></tr>)}
          <tr className="border-t"><td className="p-2"><strong>{t.evalOverall}</strong></td><td className="p-2 font-bold">{sheet.passed}/{sheet.total}</td></tr>
        </tbody>
      </table></div>
      <div className="overflow-x-auto mt-3"><table className="w-full text-sm eval-scenarios" aria-label={t.evalScenarioCol}>
        <thead><tr><th className="p-2 text-start">{t.evalScenarioCol}</th><th className="p-2 text-start">{t.evalQuestionCol}</th><th className="p-2 text-start">{t.evalLangCol}</th><th className="p-2 text-start">{t.evalExpectedCol}</th><th className="p-2 text-start">{t.evalRetrievedCol}</th><th className="p-2 text-start">{t.evalResultCol}</th></tr></thead>
        <tbody>
          {sheet.results.map(r => <tr key={r.scenario.id} className="border-t">
            <td className="p-2">{r.scenario.id}</td>
            <td className="p-2">{r.scenario.question.length > 45 ? `${r.scenario.question.slice(0, 45)}…` : r.scenario.question}</td>
            <td className="p-2">{r.scenario.language}</td>
            <td className="p-2">{r.expectedProvision || (r.scenario.expectedBehavior === "out-of-scope" ? t.evalExpectedOos : t.evalExpectedNoSrc)}</td>
            <td className="p-2">{r.retrievedProvision || (r.scenario.expectedBehavior === "out-of-scope" ? t.evalExcluded : t.evalNoSource)}</td>
            <td className="p-2 font-bold">{r.pass ? `✓ ${t.evalPass}` : `✗ ${t.evalFail}`}</td>
          </tr>)}
        </tbody>
      </table></div>
      <p className="text-xs mt-3"><strong>{t.disclaimerLabel}</strong> {DISCLAIMERS[lang]}</p>
    </div>
  )}
  </section>
  <section className={`card p-5 mt-4 ${sheet ? "no-print" : ""}`} dir={lang === "ur" ? "rtl" : undefined}><div className="flex flex-wrap gap-2 items-center"><h2 className="font-bold text-xl">{t.issueQueueHeading}</h2><button className="chip" onClick={exportChecklist}>{t.exportChecklist}</button></div>
  <p className="text-sm mt-2">{t.reportLocalNote}</p>
  {issues.length === 0 ? <p className="text-sm mt-2">{t.issueEmpty}</p> : <ul className="mt-3 space-y-3">{issues.map(i => <li key={i.id} className="border rounded-xl p-3 bg-white"><p className="text-sm"><strong>{t.issueTime}:</strong> {i.timestamp} · <strong>{t.reportReasonLabel}:</strong> {reasonLabel(i.reason)} · <strong>{t.issueLanguage}:</strong> {i.language}</p><p className="text-sm mt-1"><strong>{t.issueQuestion}:</strong> {i.question.length > 160 ? `${i.question.slice(0, 160)}…` : i.question}</p><p className="text-sm mt-1"><strong>{t.issueCitations}:</strong> {i.citation_entry_ids.join(", ") || "—"}</p>{i.note && <p className="text-sm mt-1"><strong>{t.issueNoteLabel}:</strong> {i.note}</p>}<button className="chip mt-2" onClick={() => resolveIssue(i.id)}>{t.issueResolve}</button></li>)}</ul>}
  </section>
  <section className={`card p-5 mt-4 ${sheet ? "no-print" : ""}`}><div className="flex flex-wrap gap-2 items-center"><h2 className="font-bold text-xl">Corpus verification table</h2>{["all", "verified", "pending"].map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`chip ${filter === f ? "!bg-forest-800 !text-white" : ""}`}>{f}</button>)}<button className="chip" onClick={exportDecisions}>Export review decisions JSON</button></div>
  <p className="text-sm mt-2">Hamna decisions: {counts.approved} approved · {counts.correction} needs correction · {counts.reject} rejected · {counts.pending} not reviewed (of {ALL_ENTRIES.length} entries).</p>
  <div className="overflow-x-auto mt-3"><table className="w-full text-sm"><thead><tr className="text-left"><th className="p-2">Entry</th><th className="p-2">Provision</th><th className="p-2">Status</th><th className="p-2">Hamna decision</th></tr></thead><tbody>{list.map(e => <tr key={e.id} className={`border-t ${e.verification_status !== "verified_source_checked" ? "bg-amber-50" : ""}`}><td className="p-2"><strong>{e.id}</strong><br />{e.title}</td><td className="p-2">{e.act_name} — {e.section_number}<br /><a className="underline" href={e.source_url} target="_blank" rel="noreferrer">official ↗</a></td><td className="p-2">{e.verification_status}<br />{e.version_date}</td><td className="p-2"><select aria-label={`Decision for ${e.id}`} className="border rounded p-1" value={decisions[e.id] || ""} onChange={ev => setDecisions({ ...decisions, [e.id]: ev.target.value })}><option value="">Not reviewed</option><option value="approved">Approved</option><option value="needs-correction">Needs correction</option><option value="reject">Reject</option></select></td></tr>)}</tbody></table></div></section></div>;
}
