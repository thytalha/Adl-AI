import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ask, AskResult, ClarifyQuestion } from "@/lib/ask";
import { storeGet, storeSet, storeRemove } from "@/lib/storage";
import type { Lang } from "@/data/corpus";
import { GLOSSARY } from "@/data/glossary";

const CHIPS: { label: string; q: string; lang: Lang }[] = [
  { label: "Unpaid wages (English)", q: "My employer has not paid my salary for two months. What can I do?", lang: "en" },
  { label: "Salary nahi mili (Roman Urdu)", q: "Meri salary 2 mahinay se nahi mili. Main kya kar sakta hoon?", lang: "roman" },
  { label: "Eviction (Roman Urdu)", q: "Mera landlord bina notice ke ghar khali karwa raha hai.", lang: "roman" },
  { label: "Workplace harassment", q: "I am facing harassment at my workplace. Where can I complain?", lang: "en" },
  { label: "تنخواہ نہیں ملی (اردو)", q: "میری تنخواہ دو مہینے سے نہیں ملی", lang: "ur" },
  { label: "Cyber stalking", q: "Someone is stalking me online and posting my photo without consent.", lang: "en" },
  { label: "Article 25 equality", q: "What does Article 25 of the Constitution say about equality?", lang: "en" }
];
const PERSONAS = [
  { name: "Employee", desc: "Unpaid wages, deductions, harassment at work.", q: CHIPS[0].q, lang: "en" as Lang },
  { name: "Tenant", desc: "Eviction notice, rent receipts, utility cut-off.", q: CHIPS[2].q, lang: "roman" as Lang },
  { name: "Student", desc: "Rights, information, harassment and legal-aid routes.", q: "What does Article 25 of the Constitution say about equality?", lang: "en" as Lang },
  { name: "Small business owner", desc: "Contracts, consumer duties and dispute routes.", q: "What makes a valid contract under the Contract Act?", lang: "en" as Lang }
];
function highlight(text: string) {
  let parts: (string | JSX.Element)[] = [text];
  for (const g of GLOSSARY.slice(0, 10)) {
    const next: (string | JSX.Element)[] = [];
    for (const p of parts) {
      if (typeof p !== "string") { next.push(p); continue; }
      const re = new RegExp(`(${g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
      p.split(re).forEach((seg, i) => { if (seg.toLowerCase() === g.term.toLowerCase()) next.push(<span key={g.term + i} title={`${g.term}: ${g.en}`} className="underline decoration-dotted decoration-gold-500 font-semibold">{seg}</span>); else if (seg) next.push(seg); });
    }
    parts = next;
  }
  return <>{parts}</>;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [input, setInput] = useState("");
  const [stage, setStage] = useState<"ask" | "clarify" | "answer">("ask");
  const [questions, setQuestions] = useState<ClarifyQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AskResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [history, setHistory] = useState<any[]>(() => JSON.parse(storeGet("adlai-history") || "[]"));
  const [feedback, setFeedback] = useState("");
  const [byok, setByok] = useState(() => ({ key: storeGet("adlai-byok-key") || "", baseUrl: storeGet("adlai-byok-base") || "https://api.openai.com/v1", model: storeGet("adlai-byok-model") || "gpt-4o-mini" }));
  const [listening, setListening] = useState(false);
  const lastQ = useRef("");
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => { storeSet("adlai-history", JSON.stringify(history.slice(-20))); }, [history]);
  useEffect(() => { if (stage !== "ask") flowRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [stage]);

  async function submit(q: string, l: Lang, ans: Record<string, string> = {}) {
    if (!q.trim()) return;
    setBusy(true); setError(""); lastQ.current = q;
    try {
      const r = await ask(q, l, ans, byok.key ? byok : null);
      setResult(r);
      if (r.stage === "clarify") { setQuestions(r.questions || []); setStage("clarify"); }
      else { setStage("answer"); setHistory(h => [...h, { q, lang: l, topic: r.answer?.topic, at: new Date().toISOString() }]); }
    } catch {
      setError("Something went wrong while checking sources. Please try again.");
    } finally { setBusy(false); }
  }
  function voice() {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert("Voice input is not supported in this browser. Please type your question."); return; }
    const rec = new SR(); rec.lang = lang === "ur" ? "ur-PK" : lang === "roman" ? "ur-PK" : "en-PK"; rec.interimResults = false;
    rec.onresult = (e: any) => { const t = e.results[0][0].transcript; setInput(t); };
    rec.onend = () => setListening(false); setListening(true); rec.start();
  }
  function saveFeedback(v: string) {
    setFeedback(v);
    const all = JSON.parse(storeGet("adlai-feedback") || "[]");
    all.push({ q: lastQ.current, feedback: v, topic: result?.answer?.topic, at: new Date().toISOString() });
    storeSet("adlai-feedback", JSON.stringify(all));
  }
  function exportFeedback() {
    const blob = new Blob([storeGet("adlai-feedback") || "[]"], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "adlai-feedback.json"; a.click();
  }
  function downloadAnswer() {
    const a = result?.answer; if (!a) return;
    const text = `AdlAI answer\nQuestion: ${lastQ.current}\n\n${a.summary}\n\nCitations:\n${a.citations.map(c => `- ${c.act_name} ${c.provision_label} — ${c.source_url}`).join("\n")}\n\nSteps:\n${a.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nDocuments:\n${a.documents.join("\n")}\n\n${a.disclaimer}`;
    const blob = new Blob([text], { type: "text/plain" }); const el = document.createElement("a"); el.href = URL.createObjectURL(blob); el.download = "adlai-answer.txt"; el.click();
  }
  const qtext = (q: ClarifyQuestion) => lang === "ur" ? q.text_ur : lang === "roman" ? q.text_roman : q.text_en;
  const ans = result?.answer;

  return (
    <div>
      <section className="grid md:grid-cols-5 gap-0 card overflow-hidden">
        <div className="md:col-span-2 bg-forest-800 text-white p-6 md:p-8">
          <p className="kicker !text-gold-100">Formal Report Presentation · Live Platform</p>
          <h1 className="text-5xl font-bold mt-2">AdlAI</h1>
          <p className="text-lg mt-3">An AI-Based Legal Information Assistant for Ordinary Citizens of Pakistan</p>
          <p className="italic text-gold-100 mt-4 serif text-xl">Apna Haq, Apni Zabaan Mein</p>
          <p className="text-sm text-forest-100">Your rights, in your own words — English, Urdu and Roman Urdu.</p>
          <div className="mt-5 bg-white/10 rounded-xl p-4 text-sm">Verified-source mode is on by default: AdlAI retrieves official law first, then explains only that text with citations.</div>
        </div>
        <div className="md:col-span-3 p-6">
          <p className="kicker">Prototype · Ask, understand, act</p>
          <h2 className="text-2xl font-bold text-forest-800">AdlAI in action</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4" aria-label="Four step journey">
            {[["1. Ask", "“Meri salary 2 mahinay se nahi mili…”"], ["2. Clarify", "2–3 follow-up questions"], ["3. Answer", "Plain language + exact provision cited"], ["4. Act", "Complaint route, documents, lawyer referral"]].map(([t, d], i) => (
              <div key={t} className={`rounded-lg p-3 border ${i === 3 ? "bg-forest-800 text-white" : "bg-forest-100"}`}><p className="font-bold serif">{t}</p><p className="text-sm mt-1">{d}</p></div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-5" role="group" aria-label="Language">
            {(["en", "ur", "roman"] as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`chip ${lang === l ? "!bg-forest-800 !text-white" : ""}`}>{l === "en" ? "English" : l === "ur" ? "اردو" : "Roman Urdu"}</button>)}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">{CHIPS.map(c => <button key={c.label} className="chip text-sm" onClick={() => { setLang(c.lang); setInput(c.q); setAnswers({}); submit(c.q, c.lang); }}>{c.label}</button>)}</div>
        </div>
      </section>

      <section className="grid md:grid-cols-4 gap-3 mt-5" aria-label="Who AdlAI helps">
        {PERSONAS.map(p => <button key={p.name} className="card p-4 text-left hover:border-gold-500" onClick={() => { setLang(p.lang); setInput(p.q); submit(p.q, p.lang); }}><p className="kicker">For</p><h3 className="font-bold text-lg text-forest-800">{p.name}</h3><p className="text-sm mt-1">{p.desc}</p></button>)}
      </section>

      <section className="card p-5 mt-5" aria-label="Ask AdlAI">
        <div className="flex items-center gap-2 flex-wrap" aria-label="Progress">
          {[["ask", "Describe"], ["clarify", "Analyse"], ["answer", "Explain + Guide"]].map(([s, label]) => <span key={s} className={`px-3 py-1 rounded-full text-sm font-bold ${stage === s ? "bg-forest-800 text-white" : "bg-forest-100 text-forest-800"}`}>{label}</span>)}
          <span className="text-sm text-gray-600">Describe → Analyse → Explain → Guide</span>
        </div>
        <label htmlFor="q" className="font-bold block mt-4">Describe your problem</label>
        <div className={lang === "ur" ? "rtl" : ""}>
          <textarea id="q" className="w-full border rounded-xl p-3 mt-1 text-lg" rows={3} value={input} onChange={e => setInput(e.target.value)} placeholder={lang === "roman" ? "Meri salary 2 mahinay se nahi mili…" : lang === "ur" ? "اپنا مسئلہ لکھیں…" : "My employer has not paid my salary…"} />
        </div>
        <div className="flex flex-wrap gap-2 mt-3 no-print">
          <button className="btn-primary" disabled={busy} onClick={() => { setAnswers({}); submit(input, lang); }}>{busy ? "Checking verified sources…" : "Ask AdlAI"}</button>
          <button className="btn-gold" onClick={voice} aria-pressed={listening}>{listening ? "Listening…" : "Voice input"}</button>
          <button className="chip" onClick={() => { setInput(""); setResult(null); setStage("ask"); setAnswers({}); }}>New question</button>
          <button className="chip" onClick={() => { storeRemove("adlai-history"); storeRemove("adlai-feedback"); setHistory([]); }}>Clear history</button>
        </div>
        <p className="text-sm text-gray-600 mt-2">Voice uses your browser speech recognition (en-PK / ur-PK where supported); typing always works. Regional-language voice is on the roadmap.</p>
        {error && <p role="alert" className="mt-3 p-3 rounded-lg bg-red-50 border border-red-300 text-sm">{error}</p>}

        {stage === "clarify" && (
          <div ref={flowRef} className="mt-5 border-t pt-4 scroll-mt-40" aria-label="Clarifying questions">
            <h3 className="font-bold text-xl text-forest-800">Analyse — a few quick questions</h3>
            {questions.map(q => (
              <fieldset key={q.id} className="mt-4"><legend className="font-semibold">{qtext(q)}</legend>
                <div className="flex flex-wrap gap-2 mt-2">{q.options.map(o => <button key={o} aria-pressed={answers[q.id] === o} className={`chip ${answers[q.id] === o ? "!bg-forest-800 !text-white" : ""}`} onClick={() => setAnswers({ ...answers, [q.id]: o })}>{o}</button>)}</div>
              </fieldset>
            ))}
            <button className="btn-primary mt-5" disabled={questions.some(q => !answers[q.id])} onClick={() => submit(lastQ.current || input, lang, answers)}>Get cited answer</button>
          </div>
        )}

        {stage === "answer" && ans && (
          <div ref={flowRef} className="mt-5 border-t pt-4 scroll-mt-40" aria-label="Answer">
            <div className="flex flex-wrap gap-2 items-center"><h3 className="font-bold text-xl text-forest-800">Explain</h3><span className="text-xs font-bold bg-forest-100 px-2 py-1 rounded">{ans.mode === "llm-grounded" ? "LLM-grounded (your key)" : "Verified-source mode"}</span>{ans.topic && <span className="text-xs bg-gold-100 px-2 py-1 rounded font-bold">{ans.topic}</span>}</div>
            {ans.risk_message && <div role="alert" className={`mt-3 p-4 rounded-xl border ${ans.risk === "high" ? "bg-red-50 border-red-300" : "bg-amber-50 border-amber-300"}`}><strong>{ans.risk === "high" ? "High-risk referral: " : "Caution: "}</strong>{ans.risk_message} <Link className="underline font-bold" to="/help">Get help →</Link></div>}
            <p className={`text-lg mt-3 leading-relaxed ${lang === "ur" ? "rtl" : ""}`}>{highlight(ans.summary)}</p>
            {ans.caveat && <p className="mt-3 bg-forest-100 p-3 rounded-lg text-sm"><strong>Note:</strong> {ans.caveat}</p>}
            <h4 className="font-bold mt-5">Cited provisions (official sources)</h4>
            {ans.citations.length === 0 ? <p className="text-sm mt-1">No verified provision was retrieved for this question.</p> : <div className="grid md:grid-cols-2 gap-3 mt-2">{ans.citations.map(c => (
              <article key={c.entry_id} className="border rounded-xl p-4 bg-white"><p className="kicker">{c.section_number}</p><h5 className="font-bold">{c.title}</h5><p className="text-sm mt-1">{c.act_name} — {c.provision_label}</p><p className="text-sm text-gray-600">{c.source_name} · {c.version_date} · {c.verification_status === "verified_source_checked" ? "Source-checked" : "Pending Hamna review"}</p><a className="underline font-bold text-forest-700" href={c.source_url} target="_blank" rel="noreferrer">Open official text ↗</a> <Link className="underline" to="/laws">Registry</Link></article>
            ))}</div>}
            <h4 className="font-bold mt-5">Guide — next steps</h4>
            <ol className="list-decimal pl-5 mt-2 space-y-1">{ans.steps.map(s => <li key={s}>{s}</li>)}</ol>
            <h4 className="font-bold mt-5">Documents checklist</h4>
            <div className="mt-2 space-y-1">{ans.documents.map(d => <label key={d} className="flex gap-2 items-center"><input type="checkbox" checked={!!checked[d]} onChange={e => setChecked({ ...checked, [d]: e.target.checked })} /> {d}</label>)}</div>
            <p className="mt-4 text-sm bg-gold-100 p-3 rounded-lg"><strong>Disclaimer:</strong> {ans.disclaimer}</p>
            <div className="flex flex-wrap gap-2 mt-4 no-print">
              <button className="chip" onClick={() => saveFeedback("helpful")}>Helpful</button>
              <button className="chip" onClick={() => saveFeedback("not-clear")}>Not clear</button>
              {feedback && <span className="text-sm self-center">Thanks — feedback saved locally for team user-testing.</span>}
              <button className="chip" onClick={downloadAnswer}>Download answer (.txt)</button>
              <button className="chip" onClick={() => window.print()}>Print</button>
              <button className="chip" onClick={exportFeedback}>Export feedback JSON</button>
            </div>
          </div>
        )}
      </section>

      <section className="grid md:grid-cols-2 gap-4 mt-5">
        <div className="card p-5">
          <h3 className="font-bold text-lg text-forest-800">Optional: use your own LLM key</h3>
          <p className="text-sm mt-1">Default Verified-source mode needs no key. If you paste an OpenAI-compatible key, it stays in <strong>your browser only</strong> and is used with retrieved sources as grounding. Never commit keys to GitHub.</p>
          <label className="block text-sm font-bold mt-3">API key<input type="password" className="w-full border rounded-lg p-2 mt-1" value={byok.key} onChange={e => setByok({ ...byok, key: e.target.value })} autoComplete="off" /></label>
          <label className="block text-sm font-bold mt-2">Base URL<input className="w-full border rounded-lg p-2 mt-1" value={byok.baseUrl} onChange={e => setByok({ ...byok, baseUrl: e.target.value })} /></label>
          <label className="block text-sm font-bold mt-2">Model<input className="w-full border rounded-lg p-2 mt-1" value={byok.model} onChange={e => setByok({ ...byok, model: e.target.value })} /></label>
          <div className="flex gap-2 mt-3"><button className="btn-primary" onClick={() => { storeSet("adlai-byok-key", byok.key); storeSet("adlai-byok-base", byok.baseUrl); storeSet("adlai-byok-model", byok.model); }}>Save in browser</button><button className="chip" onClick={() => { storeRemove("adlai-byok-key"); setByok({ ...byok, key: "" }); }}>Remove key</button></div>
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-lg text-forest-800">Recent questions (this browser only)</h3>
          {history.length === 0 ? <p className="text-sm mt-2">No questions yet in this browser.</p> : <ul className="text-sm mt-2 space-y-1">{history.slice(-6).reverse().map((h: any, i: number) => <li key={i}>• {h.q} <span className="text-gray-500">({h.topic || "no source"})</span></li>)}</ul>}
          <p className="text-sm mt-3">Coverage: Constitution articles, major codes/acts and judiciary guidance — see <Link className="underline font-bold" to="/laws">Laws registry</Link> for exact coverage and pending items.</p>
        </div>
      </section>
    </div>
  );
}
