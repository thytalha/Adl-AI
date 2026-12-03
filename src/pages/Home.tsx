import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ask, AskResult, ClarifyQuestion } from "@/lib/ask";
import { storeGet, storeSet, storeRemove, parseStoredArray } from "@/lib/storage";
import { UI, useLang } from "@/lib/ui";
import { detectLanguage } from "@/lib/lang";
import type { Lang } from "@/data/corpus";
import { GLOSSARY } from "@/data/glossary";
import { CHIPS, PERSONAS } from "@/data/scenarios";

function highlight(text: string) {
  let parts: (string | JSX.Element)[] = [text];
  let keyN = 0;
  for (const g of GLOSSARY) {
    const next: (string | JSX.Element)[] = [];
    for (const p of parts) {
      if (typeof p !== "string") { next.push(p); continue; }
      const re = new RegExp(`\\b(${g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "gi");
      p.split(re).forEach(seg => { if (seg.toLowerCase() === g.term.toLowerCase()) next.push(<span key={`hl-${keyN++}`} title={`${g.term}: ${g.en}`} className="underline decoration-dotted decoration-gold-500 font-semibold">{seg}</span>); else if (seg) next.push(seg); });
    }
    parts = next;
  }
  return <>{parts}</>;
}

function saveBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function validBaseUrl(u: string): boolean {
  try {
    const url = new URL(u);
    if (url.protocol === "https:") return true;
    return url.protocol === "http:" && (url.hostname === "localhost" || url.hostname === "127.0.0.1");
  } catch { return false; }
}

export default function Home() {
  const { lang, setLang } = useLang();
  const t = UI[lang];
  const location = useLocation();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [stage, setStage] = useState<"ask" | "clarify" | "answer">("ask");
  const [questions, setQuestions] = useState<ClarifyQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AskResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [history, setHistory] = useState<any[]>(() => parseStoredArray(storeGet("adlai-history")));
  const [feedback, setFeedback] = useState("");
  const [byok, setByok] = useState(() => ({ key: storeGet("adlai-byok-key") || "", baseUrl: storeGet("adlai-byok-base") || "https://api.openai.com/v1", model: storeGet("adlai-byok-model") || "gpt-4o-mini" }));
  const [byokMsg, setByokMsg] = useState("");
  const [listening, setListening] = useState(false);
  const lastQ = useRef("");
  const flowRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const busyRef = useRef(false);

  useEffect(() => { storeSet("adlai-history", JSON.stringify(history.slice(-20))); }, [history]);
  useEffect(() => { if (stage !== "ask") flowRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [stage]);

  // "Ask AdlAI about this article" (Constitution page) arrives with a
  // question in router state: run it once, in the current language.
  useEffect(() => {
    const q = (location.state as any)?.q;
    if (typeof q === "string" && q.trim()) {
      navigate(".", { replace: true, state: null });
      setInput(q);
      submit(q, lang, {}, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // detect=true only for free-typed input: typed Urdu/Roman switches the UI
  // to match. Personas, chips and history pass an explicit language and
  // must not trigger detection (personas never change the UI language).
  async function submit(q: string, l: Lang, ans: Record<string, string> = {}, detect = false) {
    if (!q.trim() || busyRef.current) return;
    let eff: Lang = l;
    if (detect) {
      const detected = detectLanguage(q);
      eff = detected !== "en" ? detected : l;
      if (eff !== lang) setLang(eff);
    }
    busyRef.current = true;
    setBusy(true); setError(""); lastQ.current = q;
    if (Object.keys(ans).length === 0) { setAnswers({}); setFeedback(""); setChecked({}); }
    try {
      const r = await ask(q, eff, ans, byok.key ? byok : null);
      setResult(r);
      if (r.stage === "clarify") { setQuestions(r.questions || []); setStage("clarify"); }
      else { setStage("answer"); setHistory(h => [...h, { q, lang: eff, topic: r.answer?.topic, at: new Date().toISOString() }].slice(-20)); }
    } catch {
      setError(UI[eff].errorGeneric);
    } finally { busyRef.current = false; setBusy(false); }
  }
  function newQuestion() {
    setInput(""); setResult(null); setStage("ask"); setAnswers({}); setQuestions([]);
    setFeedback(""); setChecked({}); setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
    inputRef.current?.focus();
  }
  function voice() {
    if (listening) return;
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { setError(t.voiceUnsupported); return; }
    try {
      const rec = new SR(); rec.lang = lang === "en" ? "en-PK" : "ur-PK"; rec.interimResults = false;
      rec.onresult = (e: any) => { const transcript = e.results?.[0]?.[0]?.transcript; if (transcript) setInput(transcript); };
      rec.onerror = () => { setListening(false); setError(t.voiceError); };
      rec.onend = () => setListening(false);
      setListening(true); rec.start();
    } catch { setListening(false); setError(t.voiceError); }
  }
  function saveFeedback(v: string) {
    setFeedback(v);
    const all = parseStoredArray(storeGet("adlai-feedback"));
    all.push({ q: lastQ.current, feedback: v, topic: result?.answer?.topic, at: new Date().toISOString() });
    storeSet("adlai-feedback", JSON.stringify(all));
  }
  function exportFeedback() {
    saveBlob("adlai-feedback.json", new Blob([storeGet("adlai-feedback") || "[]"], { type: "application/json" }));
  }
  function downloadAnswer() {
    const a = result?.answer; if (!a) return;
    const lines = [`AdlAI answer`, `Question: ${lastQ.current}`, ``, a.summary];
    if (a.risk_message) lines.push(``, `Risk note: ${a.risk_message}`);
    if (a.caveat) lines.push(``, `Note: ${a.caveat}`);
    lines.push(``, `Citations:`, ...(a.citations.length ? a.citations.map(c => `- ${c.act_name} ${c.provision_label} — ${c.source_url}`) : ["- (no verified provision retrieved)"]));
    lines.push(``, `Steps:`, ...a.steps.map((s, i) => `${i + 1}. ${s}`));
    lines.push(``, `Documents:`, ...a.documents.map(d => `- ${d}`));
    lines.push(``, a.disclaimer);
    saveBlob("adlai-answer.txt", new Blob([lines.join("\n")], { type: "text/plain" }));
  }
  function saveByok() {
    if (!validBaseUrl(byok.baseUrl.trim())) { setByokMsg(t.byokInvalidUrl); return; }
    storeSet("adlai-byok-key", byok.key); storeSet("adlai-byok-base", byok.baseUrl.trim()); storeSet("adlai-byok-model", byok.model);
    setByokMsg(t.byokSaved);
  }
  function removeByokKey() {
    storeRemove("adlai-byok-key"); setByok({ ...byok, key: "" }); setByokMsg(t.byokRemoved);
  }
  const qtext = (q: ClarifyQuestion) => lang === "ur" ? q.text_ur : lang === "roman" ? q.text_roman : q.text_en;
  const optLabel = (q: ClarifyQuestion, i: number) => lang === "ur" ? (q.options_ur?.[i] ?? q.options[i]) : lang === "roman" ? (q.options_roman?.[i] ?? q.options[i]) : q.options[i];
  const ans = result?.answer;

  return (
    <div>
      <section className="grid md:grid-cols-5 gap-0 card overflow-hidden no-print">
        <div className="md:col-span-2 bg-forest-800 text-white p-6 md:p-8">
          <p className="kicker !text-gold-100">{t.heroKicker}</p>
          <h1 className="text-5xl font-bold mt-2">AdlAI</h1>
          <p className="text-lg mt-3">{t.heroDesc}</p>
          <p className="italic text-gold-100 mt-4 serif text-xl">Apna Haq, Apni Zabaan Mein</p>
          <p className="text-sm text-forest-100">{t.heroRights}</p>
          <div className="mt-5 bg-white/10 rounded-xl p-4 text-sm">{t.heroVerified}</div>
        </div>
        <div className="md:col-span-3 p-6">
          <p className="kicker">{t.protoKicker}</p>
          <h2 className="text-2xl font-bold text-forest-800">{t.inAction}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4" aria-label="Four step journey">
            {[[t.j1t, t.j1d], [t.j2t, t.j2d], [t.j3t, t.j3d], [t.j4t, t.j4d]].map(([jt, d], i) => (
              <div key={jt} className={`rounded-lg p-3 border ${i === 3 ? "bg-forest-800 text-white" : "bg-forest-100"}`}><p className="font-bold serif">{jt}</p><p className="text-sm mt-1">{d}</p></div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-5" role="group" aria-label="Language">
            {(["en", "ur", "roman"] as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`chip ${lang === l ? "!bg-forest-800 !text-white" : ""}`}>{l === "en" ? "English" : l === "ur" ? "اردو" : "Roman Urdu"}</button>)}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">{CHIPS.map(c => <button key={c.label} className="chip text-sm" disabled={busy} onClick={() => { setLang(c.lang); setInput(c.q); submit(c.q, c.lang, {}, false); }}>{c.label}</button>)}</div>
        </div>
      </section>

      <section className="grid md:grid-cols-4 gap-3 mt-5 no-print" aria-label="Who AdlAI helps" dir={lang === "ur" ? "rtl" : undefined}>
        {PERSONAS.map(p => <button key={p.key} className="card p-4 text-start hover:border-gold-500" disabled={busy} onClick={() => { setInput(p.q[lang]); submit(p.q[lang], lang, {}, false); }}><span className="kicker block">{t.forLabel}</span><span className="font-bold text-lg text-forest-800 block">{t[p.key]}</span><span className="text-sm mt-1 block">{t[`${p.key}D` as keyof typeof t]}</span></button>)}
      </section>

      <section className="card p-5 mt-5" aria-label="Ask AdlAI">
        <div className="flex items-center gap-2 flex-wrap" aria-label="Progress">
          {[["ask", t.describe], ["clarify", t.analyse], ["answer", t.explainGuide]].map(([s, label]) => <span key={s} className={`px-3 py-1 rounded-full text-sm font-bold ${stage === s ? "bg-forest-800 text-white" : "bg-forest-100 text-forest-800"}`}>{label}</span>)}
          <span className="text-sm text-gray-600">{t.flowLine}</span>
        </div>
        <label htmlFor="q" className="font-bold block mt-4">{t.describeProblem}</label>
        <div dir={lang === "ur" ? "rtl" : undefined}>
          <textarea id="q" ref={inputRef} className="w-full border rounded-xl p-3 mt-1 text-lg" rows={3} maxLength={2000} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(input, lang, {}, true); } }} placeholder={t.placeholder} />
        </div>
        <div className="flex flex-wrap gap-2 mt-3 no-print">
          <button className="btn-primary" disabled={busy || !input.trim()} onClick={() => submit(input, lang, {}, true)}>{busy ? t.busy : t.askBtn}</button>
          <button className="btn-gold" onClick={voice} aria-pressed={listening} disabled={listening}>{listening ? t.listening : t.voiceBtn}</button>
          <button className="chip" onClick={newQuestion}>{t.newQuestion}</button>
          <button className="chip" onClick={() => { storeRemove("adlai-history"); storeRemove("adlai-feedback"); setHistory([]); setFeedback(""); }}>{t.clearHistory}</button>
        </div>
        <p className="text-sm text-gray-600 mt-2 no-print">{t.voiceNote}</p>
        {error && <p role="alert" className="mt-3 p-3 rounded-lg bg-red-50 border border-red-300 text-sm">{error}</p>}

        {stage === "clarify" && (
          <div ref={flowRef} className="mt-5 border-t pt-4 scroll-mt-40" aria-label="Clarifying questions" dir={lang === "ur" ? "rtl" : undefined}>
            <h3 className="font-bold text-xl text-forest-800">{t.clarifyHeading}</h3>
            {questions.map(q => (
              <fieldset key={q.id} className="mt-4"><legend className="font-semibold">{qtext(q)}</legend>
                <div className="flex flex-wrap gap-2 mt-2">{q.options.map((o, i) => <button key={o} aria-pressed={answers[q.id] === o} className={`chip ${answers[q.id] === o ? "!bg-forest-800 !text-white" : ""}`} onClick={() => setAnswers({ ...answers, [q.id]: o })}>{optLabel(q, i)}</button>)}</div>
              </fieldset>
            ))}
            <button className="btn-primary mt-5" disabled={busy || questions.some(q => !answers[q.id])} onClick={() => submit(lastQ.current || input, lang, answers, false)}>{busy ? t.busy : t.getCited}</button>
          </div>
        )}

        {stage === "answer" && ans && (
          <div ref={flowRef} className="mt-5 border-t pt-4 scroll-mt-40" aria-label="Answer" dir={lang === "ur" ? "rtl" : undefined}>
            <div className="flex flex-wrap gap-2 items-center"><h3 className="font-bold text-xl text-forest-800">{t.explain}</h3><span className="text-xs font-bold bg-forest-100 px-2 py-1 rounded">{ans.mode === "llm-grounded" ? t.llmMode : t.verifiedMode}</span>{ans.topic && <span className="text-xs bg-gold-100 px-2 py-1 rounded font-bold">{ans.topic}</span>}</div>
            {ans.llmFailed && <p className="mt-3 text-sm bg-amber-50 border border-amber-300 rounded-lg p-3">{t.llmFallbackNote}</p>}
            {ans.risk_message && <div role="alert" className={`mt-3 p-4 rounded-xl border ${ans.risk === "high" ? "bg-red-50 border-red-300" : "bg-amber-50 border-amber-300"}`}><strong>{ans.risk === "high" ? t.highRisk : t.caution}</strong>{ans.risk_message} <Link className="underline font-bold" to="/help">{t.getHelp}</Link></div>}
            <p className="text-lg mt-3 leading-relaxed">{highlight(ans.summary)}</p>
            {ans.caveat && <p className="mt-3 bg-forest-100 p-3 rounded-lg text-sm"><strong>{t.note}</strong> {ans.caveat}</p>}
            <h4 className="font-bold mt-5">{t.citedHeading}</h4>
            {ans.citations.length === 0 ? <p className="text-sm mt-1">{t.noProvision}</p> : <div className="grid md:grid-cols-2 gap-3 mt-2">{ans.citations.map(c => (
              <article key={c.entry_id} dir="auto" className="border rounded-xl p-4 bg-white"><p className="kicker">{c.section_number}</p><h5 className="font-bold">{c.title}</h5><p className="text-sm mt-1">{c.act_name} — {c.provision_label}</p><p className="text-sm text-gray-600">{c.source_name} · {c.version_date} · {c.verification_status === "verified_source_checked" ? t.sourceChecked : t.pendingReview}</p><a className="underline font-bold text-forest-700" href={c.source_url} target="_blank" rel="noreferrer">{t.openOfficial}</a> <Link className="underline" to="/laws">{t.registry}</Link></article>
            ))}</div>}
            <h4 className="font-bold mt-5">{t.guideHeading}</h4>
            <ol className="list-decimal ps-5 mt-2 space-y-1">{ans.steps.map(s => <li key={s}>{s}</li>)}</ol>
            <h4 className="font-bold mt-5">{t.docsHeading}</h4>
            <div className="mt-2 space-y-1">{ans.documents.map(d => <label key={d} className="flex gap-2 items-center"><input type="checkbox" checked={!!checked[d]} onChange={e => setChecked({ ...checked, [d]: e.target.checked })} /> {d}</label>)}</div>
            <p className="mt-4 text-sm bg-gold-100 p-3 rounded-lg"><strong>{t.disclaimerLabel}</strong> {ans.disclaimer}</p>
            <div className="flex flex-wrap gap-2 mt-4 no-print">
              <button className="chip" onClick={() => saveFeedback("helpful")}>{t.helpful}</button>
              <button className="chip" onClick={() => saveFeedback("not-clear")}>{t.notClear}</button>
              {feedback && <span className="text-sm self-center">{t.thanks}</span>}
              <button className="chip" onClick={downloadAnswer}>{t.download}</button>
              <button className="chip" onClick={() => window.print()}>{t.print}</button>
              <button className="chip" onClick={exportFeedback}>{t.exportFeedback}</button>
            </div>
          </div>
        )}
      </section>

      <section className="grid md:grid-cols-2 gap-4 mt-5 no-print">
        <div className="card p-5">
          <h3 className="font-bold text-lg text-forest-800">{t.byokTitle}</h3>
          <p className="text-sm mt-1">{t.byokBody1}<strong>{t.byokBodyStrong}</strong>{t.byokBody2}</p>
          <label className="block text-sm font-bold mt-3">{t.apiKey}<input type="password" className="w-full border rounded-lg p-2 mt-1" value={byok.key} onChange={e => setByok({ ...byok, key: e.target.value })} autoComplete="off" /></label>
          <label className="block text-sm font-bold mt-2">{t.baseUrl}<input className="w-full border rounded-lg p-2 mt-1" value={byok.baseUrl} onChange={e => setByok({ ...byok, baseUrl: e.target.value })} /></label>
          <label className="block text-sm font-bold mt-2">{t.model}<input className="w-full border rounded-lg p-2 mt-1" value={byok.model} onChange={e => setByok({ ...byok, model: e.target.value })} /></label>
          <div className="flex gap-2 mt-3"><button className="btn-primary" onClick={saveByok}>{t.saveBrowser}</button><button className="chip" onClick={removeByokKey}>{t.removeKey}</button></div>
          {byokMsg && <p role="status" className="text-sm mt-2">{byokMsg}</p>}
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-lg text-forest-800">{t.recentHeading}</h3>
          {history.length === 0 ? <p className="text-sm mt-2">{t.recentEmpty}</p> : <ul className="text-sm mt-2 space-y-1">{history.slice(-6).reverse().map((h: any, i: number) => <li key={`${h.at || i}-${i}`}><button className="text-start underline decoration-dotted hover:text-forest-700" disabled={busy} onClick={() => { const hl: Lang = h.lang === "ur" || h.lang === "roman" ? h.lang : "en"; setLang(hl); setInput(h.q); submit(h.q, hl, {}, false); }}>• {h.q} <span className="text-gray-500">({h.topic || t.noSourceTag})</span></button></li>)}</ul>}
          <p className="text-sm mt-3">{t.coverage1}<Link className="underline font-bold" to="/laws">{t.coverageLink}</Link>{t.coverage2}</p>
        </div>
      </section>
    </div>
  );
}
