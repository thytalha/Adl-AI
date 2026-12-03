import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ARTICLE_DETAILS, ARTICLE_INDEX, CONSTITUTION_SOURCE, PARTS } from "@/data/constitution";
import { useLang } from "@/lib/ui";
export default function ConstitutionPage() {
  const { lang } = useLang();
  const [q, setQ] = useState(""); const [sel, setSel] = useState(ARTICLE_DETAILS[0]);
  const idx = useMemo(() => ARTICLE_INDEX.filter(a => (a.n + " " + a.h).toLowerCase().includes(q.toLowerCase())), [q]);
  const detailByN = useMemo(() => new Map(ARTICLE_DETAILS.map(a => [a.article, a])), []);
  const citizenUse = lang === "ur" ? sel.citizen_use_ur : lang === "roman" ? sel.citizen_use_roman : sel.citizen_use;
  const askQ = lang === "ur" ? `آئین کا آرٹیکل ${sel.article} کیا کہتا ہے؟` : lang === "roman" ? `Aaeen ka Article ${sel.article} kya kehta hai?` : `What does Article ${sel.article} of the Constitution say?`;
  return <div><p className="kicker">Constitution of Pakistan, 1973</p><h1 className="text-3xl font-bold text-forest-800">Browse the Constitution</h1>
  <p className="mt-2">Source: {CONSTITUTION_SOURCE.name}. Version: {CONSTITUTION_SOURCE.version} Accessed {CONSTITUTION_SOURCE.accessed}. <a className="underline font-bold" href={CONSTITUTION_SOURCE.url} target="_blank" rel="noreferrer">Official full text (PDF) ↗</a></p>
  <p className="text-sm mt-1">Coverage honesty: the full article index (Articles 1–280, Parts/Chapters) is bundled from the official Contents; citizen-relevant articles below include official-text excerpts checked on the opened official PDF. For any other article, use the official full text link — AdlAI does not claim bundled text it has not verified.</p>
  <div className="grid md:grid-cols-3 gap-2 mt-4">{PARTS.map(p => <div key={p.part} className="card p-3"><p className="kicker">{p.part} · {p.range}</p><h3 className="font-bold">{p.title}</h3><p className="text-sm">{p.chapters}</p></div>)}</div>
  <div className="grid md:grid-cols-2 gap-4 mt-5">
    <section className="card p-5"><h2 className="font-bold text-xl">Citizen-relevant articles (official excerpts)</h2><div className="flex flex-wrap gap-2 mt-3">{ARTICLE_DETAILS.map(a => <button key={a.article} onClick={() => setSel(a)} aria-pressed={sel.article === a.article} className={`chip ${sel.article === a.article ? "!bg-forest-800 !text-white" : ""}`}>Art. {a.article}</button>)}</div>
    <h3 className="font-bold text-lg mt-4">Article {sel.article} — {sel.heading}</h3><p className="text-sm text-gray-600">{sel.part}</p>
    <blockquote className="border-s-4 border-gold-500 ps-3 mt-3 italic" dir="ltr">{sel.official_text}</blockquote>
    <p className="mt-3" dir="ltr"><strong>Plain meaning:</strong> {sel.plain_en}</p><p className="mt-1 rtl text-right">{sel.plain_ur}</p><p className="mt-1" dir="ltr">{sel.plain_roman}</p>
    <p className="mt-2 text-sm"><strong>When citizens use it:</strong> {citizenUse}</p>
    <Link className="btn-primary inline-block mt-3" to="/" state={{ q: askQ }}>Ask AdlAI about this article →</Link></section>
    <section className="card p-5"><h2 className="font-bold text-xl">Article index (1–280)</h2><input aria-label="Search articles" className="border rounded-lg p-2 w-full mt-2" placeholder="Search article number or heading…" value={q} onChange={e => setQ(e.target.value)} />
    <p className="text-sm mt-2">{idx.length} articles shown</p>
    {idx.length === 0 ? <p className="text-sm mt-2">No articles match “{q}”. Try an article number (e.g. 25) or a heading word (e.g. equality).</p> :
    <ul className="mt-2 max-h-96 overflow-auto text-sm space-y-1">{idx.map(a => { const d = detailByN.get(a.n); return <li key={a.n} className="border-b pb-1">{d ? <button className="text-start underline decoration-dotted hover:text-forest-700" onClick={() => setSel(d)}><strong>Article {a.n}</strong> — {a.h}</button> : <><strong>Article {a.n}</strong> — {a.h}</>} <span className="text-gray-500">({a.part})</span></li>; })}</ul>}</section>
  </div></div>;
}
