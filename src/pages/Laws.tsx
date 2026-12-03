import { useMemo, useState } from "react";
import { CATEGORIES, REGISTRY } from "@/data/registry";
export default function Laws() {
  const [cat, setCat] = useState("All");
  const list = useMemo(() => REGISTRY.filter(r => cat === "All" || r.category === cat), [cat]);
  return <div><p className="kicker">Official source registry</p><h1 className="text-3xl font-bold text-forest-800">Laws catalogue</h1>
  <p className="mt-2">Every AdlAI citation links to a registry entry and its official full text. Coverage badges state honestly whether text is bundled as provision entries or linked only. “All official texts” means this complete registry architecture — where a gazette text cannot be bundled, the registry links the official text and says so.</p>
  <div className="flex flex-wrap gap-2 mt-4">{CATEGORIES.map(c => <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "!bg-forest-800 !text-white" : ""}`}>{c}</button>)}</div>
  <div className="grid md:grid-cols-2 gap-3 mt-4">{list.map(r => <article key={r.id} className="card p-4"><p className="kicker">{r.category} · {r.type}</p><h3 className="font-bold">{r.title}</h3><p className="text-sm mt-1">{r.note}</p><p className="text-sm text-gray-600 mt-2">{r.issuing} · {r.version}</p><p className="text-sm mt-1"><span className="font-bold bg-forest-100 px-2 py-0.5 rounded">{r.coverage}</span> <span className="font-bold">{r.status === "verified_source_checked" ? "✓ Source-checked" : "◐ Pending review"}</span></p><a className="underline font-bold" href={r.url} target="_blank" rel="noreferrer">Official text ↗</a></article>)}</div></div>;
}
