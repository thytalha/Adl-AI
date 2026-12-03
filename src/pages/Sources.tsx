import { useMemo, useState } from "react";
import { ALL_ENTRIES, entryCategory } from "@/data/allEntries";
export default function Sources() {
  const [cat, setCat] = useState("All"); const [q, setQ] = useState("");
  const cats = ["All", ...Array.from(new Set(ALL_ENTRIES.map(entryCategory)))];
  const list = useMemo(() => ALL_ENTRIES.filter(e => (cat === "All" || entryCategory(e) === cat) && (e.title + e.act_name + e.section_number).toLowerCase().includes(q.toLowerCase())), [cat, q]);
  return <div><p className="kicker">Knowledge base</p><h1 className="text-3xl font-bold text-forest-800">Verified sources in AdlAI</h1>
  <p className="mt-2">Every chat citation comes from an entry below. Each entry records act, section/article, version date, official source URL and verification status. Pending entries claim no section number.</p>
  <div className="flex flex-wrap gap-2 mt-4"><input aria-label="Search sources" className="border rounded-lg p-2 flex-1 min-w-52" placeholder="Search act, section, topic…" value={q} onChange={e => setQ(e.target.value)} />
  {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "!bg-forest-800 !text-white" : ""}`}>{c}</button>)}</div>
  <p className="text-sm mt-3">{list.length} entries shown · {ALL_ENTRIES.filter(e => e.verification_status === "verified_source_checked").length} source-checked · {ALL_ENTRIES.filter(e => e.verification_status !== "verified_source_checked").length} pending Hamna review</p>
  {list.length === 0 ? <p className="text-sm mt-2">No sources match “{q}” in {cat}. Clear the search or pick another category.</p> :
  <div className="grid md:grid-cols-2 gap-3 mt-3">{list.map(e => <article key={e.id} className="card p-4"><p className="kicker">{entryCategory(e)} · {e.section_number}</p><h3 className="font-bold">{e.title}</h3><p className="text-sm mt-1" dir="auto">{e.summary_en.slice(0, 220)}…</p><p className="text-sm text-gray-600 mt-2">{e.source_name} · {e.version_date}</p><p className="text-sm font-bold">{e.verification_status === "verified_source_checked" ? "✓ Source-checked" : "◐ Pending Hamna review"}</p><a className="underline font-bold" href={e.source_url} target="_blank" rel="noreferrer">Official source ↗</a></article>)}</div>}</div>;
}
