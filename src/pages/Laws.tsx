import { useMemo, useState } from "react";
import { CATEGORIES, REGISTRY } from "@/data/registry";
export default function Laws() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => REGISTRY.filter(r => (cat === "All" || r.category === cat) && (r.title + " " + r.category + " " + r.note + " " + r.issuing).toLowerCase().includes(q.toLowerCase())), [cat, q]);
  return <div><p className="kicker">Official source registry</p><h1 className="text-3xl font-bold text-forest-800">Laws catalogue</h1>
  <p className="mt-2">Every AdlAI citation links to a registry entry and its official full text. Coverage badges state honestly whether text is bundled as provision entries or linked only. “All official texts” means this complete registry architecture — where a gazette text cannot be bundled, the registry links the official text and says so.</p>
  <input aria-label="Search laws" className="border rounded-lg p-2 w-full mt-4" placeholder="Search act, category or keyword…" value={q} onChange={e => setQ(e.target.value)} />
  <div className="flex flex-wrap gap-2 mt-3">{CATEGORIES.map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`chip ${cat === c ? "!bg-forest-800 !text-white" : ""}`}>{c}</button>)}</div>
  <p className="text-sm mt-3">{list.length} laws shown</p>
  {list.length === 0 ? <p className="text-sm mt-2">No laws match “{q}” in {cat}. Clear the search or pick another category.</p> :
  <div className="grid md:grid-cols-2 gap-3 mt-3">{list.map(r => <article key={r.id} className="card p-4"><p className="kicker">{r.category} · {r.type}</p><h3 className="font-bold">{r.title}</h3><p className="text-sm mt-1">{r.note}</p><p className="text-sm text-gray-600 mt-2">{r.issuing} · {r.version}</p><p className="text-sm mt-1"><span className="font-bold bg-forest-100 px-2 py-0.5 rounded">{r.coverage}</span> <span className="font-bold">{r.status === "verified_source_checked" ? "✓ Source-checked" : "◐ Pending review"}</span></p><a className="underline font-bold" href={r.url} target="_blank" rel="noreferrer">Official text ↗</a></article>)}</div>}</div>;
}
