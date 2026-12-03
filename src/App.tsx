import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { storeGet, storeSet } from "@/lib/storage";
import Home from "@/pages/Home";
import Sources from "@/pages/Sources";
import Review from "@/pages/Review";
import About from "@/pages/About";
import Glossary from "@/pages/Glossary";
import Plans from "@/pages/Plans";
import Research from "@/pages/Research";
import Help from "@/pages/Help";
import ConstitutionPage from "@/pages/ConstitutionPage";
import Laws from "@/pages/Laws";
import Judiciary from "@/pages/Judiciary";

const NAV = [["/", "Ask"], ["/constitution", "Constitution"], ["/laws", "Laws"], ["/judiciary", "Judiciary"], ["/sources", "Sources"], ["/glossary", "Glossary"], ["/help", "Help"], ["/plans", "Plans"], ["/research", "Research"], ["/review", "Review"], ["/about", "About"]];

export default function App() {
  const [consent, setConsent] = useState(() => storeGet("adlai-consent") === "yes");
  const [large, setLarge] = useState(() => storeGet("adlai-large") === "yes");
  useEffect(() => { document.body.classList.toggle("large-text", large); storeSet("adlai-large", large ? "yes" : "no"); }, [large]);
  return (
    <div className="min-h-screen flex flex-col">
      {!consent && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Disclaimer and consent">
          <div className="card max-w-lg w-full p-6">
            <p className="kicker">Before you start</p>
            <h2 className="text-2xl font-bold text-forest-800 mt-1">Legal information, not legal advice</h2>
            <p className="mt-2 font-bold text-forest-800">Maloomat hai, qanooni mashwara nahi.</p>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-base">
              <li>AdlAI is <strong>not a lawyer</strong> and never promises an outcome.</li>
              <li>Answers cite verified official sources; always verify before acting.</li>
              <li>High-risk cases are referred to licensed lawyers / legal aid.</li>
              <li>No account is needed. Chat stays in your browser; nothing is sent to a server except, if you add your own API key, your question to that provider.</li>
            </ul>
            <button className="btn-primary w-full mt-5" onClick={() => { storeSet("adlai-consent", "yes"); setConsent(true); }}>I understand — continue</button>
            <p className="text-sm mt-3 text-gray-600">Consent is stored only in your browser. You can clear history and stored data at any time on the Ask page.</p>
          </div>
        </div>
      )}
      <header className="bg-forest-800 text-white sticky top-0 z-20 shadow no-print">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3 justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label="AdlAI home">
            <span className="w-10 h-10 rounded bg-white text-forest-800 flex items-center justify-center font-bold serif text-xl" aria-hidden="true">A</span>
            <span><span className="font-bold text-xl block leading-tight serif">AdlAI</span><span className="text-sm text-gold-100 italic">Apna Haq, Apni Zabaan Mein</span></span>
          </Link>
          <button className="chip !bg-transparent !text-white !border-white text-sm" onClick={() => setLarge(!large)} aria-pressed={large}>{large ? "Normal text" : "Large text"}</button>
        </div>
        <nav className="max-w-6xl mx-auto px-4 pb-3 flex flex-wrap gap-1" aria-label="Main">
          {NAV.map(([to, label]) => <NavLink key={to} to={to} className={({ isActive }) => `px-3 py-1.5 rounded-lg text-sm font-semibold ${isActive ? "bg-gold-500 text-forest-900" : "hover:bg-forest-700 text-white"}`}>{label}</NavLink>)}
        </nav>
        <div className="bg-gold-500 text-forest-900 text-center text-sm font-semibold px-4 py-1.5">Legal information, not legal advice — every answer cites its official source.</div>
      </header>
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/review" element={<Review />} />
          <Route path="/about" element={<About />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/research" element={<Research />} />
          <Route path="/help" element={<Help />} />
          <Route path="/constitution" element={<ConstitutionPage />} />
          <Route path="/laws" element={<Laws />} />
          <Route path="/judiciary" element={<Judiciary />} />
        </Routes>
      </main>
      <footer className="bg-forest-900 text-forest-100 mt-10 no-print">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm space-y-2">
          <p><strong>AdlAI</strong> — An AI-Based Legal Information Assistant for Ordinary Citizens of Pakistan. <em>Apna Haq, Apni Zabaan Mein: Your Rights, In Your Own Words.</em></p>
          <p>Prepared for Ms. Iqra Rafiq, Formal Report Writing, Department of Software Engineering, FAST NUCES. Team: Abdullah Tahir (CEO) · Talha Pasha (CTO) · Eman Fatima · Rabia · Hamna Faisal (Legal &amp; Compliance).</p>
          <p>Privacy: no accounts, no server storage. Chat history, feedback, consent and any bring-your-own API key stay in your browser local storage and can be cleared on the Ask page.</p>
        </div>
      </footer>
    </div>
  );
}
