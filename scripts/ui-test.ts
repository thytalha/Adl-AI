// @ts-nocheck
// DOM click-tests: mounts the real App in jsdom and exercises every
// interactive element (buttons, chips, personas, selects, inputs,
// downloads, feedback, BYOK, routing, storage failure modes).
// Run: npm run test:ui
import { JSDOM } from "jsdom";

const dom = new JSDOM(`<!doctype html><html><head></head><body><div id="root"></div></body></html>`, {
  url: "http://localhost/",
  pretendToBeVisual: true
});
const w: any = dom.window;
for (const k of ["window", "document", "navigator", "HTMLElement", "HTMLAnchorElement", "HTMLInputElement", "HTMLTextAreaElement", "HTMLSelectElement", "Element", "Node", "SVGElement", "MutationObserver", "Event", "MouseEvent", "KeyboardEvent", "getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame", "localStorage", "sessionStorage", "location", "history"]) {
  try { Object.defineProperty(globalThis, k, { value: k === "window" ? w : w[k], configurable: true, writable: true }); } catch { /* read-only global (navigator): jsdom value not needed */ }
}
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

// --- mocks ---
let printCalls = 0, alertCalls = 0;
w.print = () => { printCalls++; };
w.alert = () => { alertCalls++; };
w.scrollTo = () => {};
w.Element.prototype.scrollIntoView = () => {};
const blobs: Blob[] = [];
const downloads: { download: string; href: string }[] = [];
(globalThis as any).URL.createObjectURL = (b: Blob) => { blobs.push(b); return `blob:mock-${blobs.length}`; };
(globalThis as any).URL.revokeObjectURL = () => {};
// BYOK calls are stubbed: a 401 (invalid key) must fall back gracefully.
(globalThis as any).fetch = async () => ({ ok: false, status: 401, json: async () => ({}) });
const origAnchorClick = w.HTMLAnchorElement.prototype.click;
w.HTMLAnchorElement.prototype.click = function () {
  if (String(this.href).startsWith("blob:")) { downloads.push({ download: this.download, href: this.href }); return; }
  return origAnchorClick.call(this);
};

const React = await import("react");
const { act } = React as any;
const { createRoot } = await import("react-dom/client");
const { MemoryRouter, HashRouter } = await import("react-router-dom");
const App = (await import("../src/App")).default;

let passed = 0, total = 0;
function check(name: string, ok: boolean) { total++; if (ok) passed++; console.log(`${ok ? "PASS" : "FAIL"} ${name}`); }

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
async function flush(times = 4) { for (let i = 0; i < times; i++) await act(async () => { await sleep(5); }); }
async function waitFor(fn: () => boolean, label: string, timeout = 4000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) { if (fn()) return true; await act(async () => { await sleep(15); }); }
  console.log(`  (waitFor timed out: ${label})`);
  return fn();
}

let root: any = null, container: any = null;
async function render(route = "/", opts: { consent?: boolean; state?: any } = {}) {
  if (root) { await act(async () => root.unmount()); root = null; }
  document.body.innerHTML = `<div id="root"></div>`;
  container = document.getElementById("root");
  try { if (opts.consent !== false && !w.localStorage.getItem("adlai-consent")) w.localStorage.setItem("adlai-consent", "yes"); } catch { /* blocked-storage test */ }
  root = createRoot(container);
  const entry = opts.state ? { pathname: route, state: opts.state } : route;
  await act(async () => { root.render(React.createElement(MemoryRouter, { initialEntries: [entry] }, React.createElement(App))); });
  await flush();
}
function text() { return container?.textContent || ""; }
function has(s: string) { return text().includes(s); }
function all(sel: string) { return Array.from(container.querySelectorAll(sel)); }
function byText(sel: string, s: string) { return all(sel).find((el: any) => (el.textContent || "").includes(s)); }
function navText() { return all("nav a").map((a: any) => a.textContent.trim()); }
async function click(el: any) {
  if (!el) throw new Error("click: element not found");
  await act(async () => { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 })); });
  await flush();
}
async function setValue(el: any, v: string) {
  const proto = el.tagName === "TEXTAREA" ? w.HTMLTextAreaElement.prototype : el.tagName === "SELECT" ? w.HTMLSelectElement.prototype : w.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
  await act(async () => {
    setter.call(el, v);
    el.dispatchEvent(new w.Event("input", { bubbles: true }));
    el.dispatchEvent(new w.Event("change", { bubbles: true }));
  });
  await flush();
}
async function completeWagesClarify(labels: string[]) {
  for (const l of labels) await click(byText("button", l));
  await click(byText("button", "Get cited answer") || byText("button", "Hawalay ke saath jawab") || byText("button", "حوالے کے ساتھ جواب"));
  await waitFor(() => has("Cited provisions") || has("Hawala shuda dafaat") || has("حوالہ شدہ دفعات"), "answer citations");
}

// ============ consent ============
w.localStorage.clear();
await render("/", { consent: false });
check("consent modal shows on first visit", has("I understand — continue"));
await click(byText("button", "I understand"));
check("consent accept hides modal", !has("I understand — continue"));
await render("/");
check("consent persists across remount (no modal)", !has("I understand — continue") && has("AdlAI in action"));

// ============ routes render ============
const ROUTES: [string, string][] = [
  ["/", "AdlAI in action"], ["/constitution", "Browse the Constitution"], ["/laws", "Laws catalogue"],
  ["/judiciary", "Courts, forums and filing routes"], ["/sources", "Verified sources in AdlAI"],
  ["/glossary", "Legal glossary"], ["/help", "Get human help"], ["/plans", "Free for citizens"],
  ["/research", "Why AdlAI is designed this way"], ["/review", "Legal review"], ["/about", "How AdlAI works"]
];
for (const [path, heading] of ROUTES) {
  await render(path);
  check(`route ${path} renders heading`, has(heading));
}
await render("/no-such-page");
check("unknown route redirects home", has("AdlAI in action"));
await render("/laws");
const navLinks = all("nav a");
check("nav active state: Laws active, Ask not active on /laws",
  navLinks.find((a: any) => a.textContent.trim() === "Laws")?.className.includes("bg-gold-500") &&
  !navLinks.find((a: any) => a.textContent.trim() === "Ask")?.className.includes("bg-gold-500"));

// ============ large text ============
await render("/");
await click(byText("button", "Large text"));
check("Large text toggles root class + label", document.documentElement.classList.contains("large-text") && has("Normal text"));
await render("/");
check("Large text persists across remount", document.documentElement.classList.contains("large-text"));
await click(byText("button", "Normal text"));
check("Normal text toggle restores", !document.documentElement.classList.contains("large-text"));

// ============ persona bug regression (English stays English) ============
w.localStorage.clear(); w.localStorage.setItem("adlai-consent", "yes");
await render("/");
check("Ask button disabled with empty input", (byText("button", "Ask AdlAI") as any)?.disabled === true);
await click(byText("button", "Tenant"));
await waitFor(() => has("Analyse — a few quick questions"), "tenant clarify");
check("PERSONA BUG: Tenant click keeps English UI", navText().includes("Ask") && !navText().includes("Poochhen"));
check("Tenant clarify asks province in English", has("In which province is the rented property?"));
check("Get cited answer disabled until all answered", (byText("button", "Get cited answer") as any)?.disabled === true);
await click(byText("button", "Punjab"));
check("Get cited still disabled with partial answers", (byText("button", "Get cited answer") as any)?.disabled === true);
await click(byText("button", "No"));
await click(byText("button", "Neither"));
check("Get cited enabled when complete", (byText("button", "Get cited answer") as any)?.disabled === false);
await click(byText("button", "Get cited answer"));
await waitFor(() => has("Cited provisions"), "tenant answer");
check("Tenant answer cites Punjab Rented Premises + disclaimer", has("Punjab Rented Premises") && /legal information/i.test(text()));
check("Tenant answer shows risk banner + guide + documents", has("Caution:") && has("Guide — next steps") && has("Documents checklist"));
const citeLink = all("a").find((a: any) => (a.textContent || "").includes("Open official text"));
check("citation link is external https with target _blank", !!citeLink && /^https?:\/\//.test(citeLink.href) && citeLink.target === "_blank");
const docBox = all("input[type=checkbox]")[0];
await click(docBox);
check("document checkbox toggles", docBox.checked === true);
await click(byText("button", "Helpful"));
check("Helpful feedback shows thanks + persists", has("feedback saved") && (w.localStorage.getItem("adlai-feedback") || "").includes("helpful"));
blobs.length = 0; downloads.length = 0;
await click(byText("button", "Download answer"));
const dlText = blobs.length ? await blobs[blobs.length - 1].text() : "";
check("Download answer file has citations/steps/disclaimer + sane filename", dlText.includes("Citations:") && dlText.includes("Punjab Rented Premises") && dlText.includes("Steps:") && downloads.some(d => d.download === "adlai-answer.txt"));
printCalls = 0;
await click(byText("button", "Print"));
check("Print button calls window.print", printCalls === 1);
check("history lists the tenant question", has("My landlord is forcing me to vacate"));
await click(byText("button", "My landlord is forcing me to vacate"));
await waitFor(() => has("Analyse — a few quick questions"), "history reload clarify");
check("history item click reloads the question flow", has("In which province is the rented property?"));
await click(byText("button", "New question"));
check("New question resets input/answer/stage", (container.querySelector("#q") as any)?.value === "" && !has("Cited provisions") && !has("Analyse — a few quick questions"));
await click(byText("button", "Clear history"));
check("Clear history empties recent list", has("No questions yet in this browser"));

// ============ chips switch to labelled language ============
await render("/");
await click(byText("button", "Salary nahi mili (Roman Urdu)"));
await waitFor(() => has("Tajzia"), "roman clarify");
check("Roman chip switches UI to Roman Urdu", navText().includes("Poochhen"));
await completeWagesClarify(["Punjab", "Kuch hai", "2 mahinay"]);
check("Roman chip answer cites wages law in Roman Urdu", has("Payment of Wages") && /ujrat/i.test(text()));
await render("/");
await click(all("button").find((b: any) => (b.textContent || "").includes("تنخواہ نہیں ملی")));
await waitFor(() => has("تجزیہ"), "urdu clarify");
check("Urdu chip switches UI to Urdu + RTL", navText().includes("پوچھیں") && document.documentElement.dir === "rtl");

// ============ persona in Urdu stays Urdu ============
await render("/");
await click(byText("button", "اردو"));
check("language toggle switches nav to Urdu", navText().includes("پوچھیں"));
await click(byText("button", "ملازم"));
await waitFor(() => has("تجزیہ"), "urdu persona clarify");
check("PERSONA: Employee click in Urdu stays Urdu", navText().includes("پوچھیں") && has("آپ کی کام کی جگہ کس صوبے میں ہے؟"));

// ============ typed detection + Enter key + double submit ============
w.localStorage.clear(); w.localStorage.setItem("adlai-consent", "yes");
await render("/");
await setValue(container.querySelector("#q"), "Meri salary 2 mahinay se nahi mili, main kya kar sakta hoon?");
await click(byText("button", "Ask AdlAI"));
await waitFor(() => has("Tajzia"), "typed roman clarify");
check("typed Roman Urdu auto-detects and switches UI", navText().includes("Poochhen"));
w.localStorage.clear(); w.localStorage.setItem("adlai-consent", "yes");
await render("/");
await setValue(container.querySelector("#q"), "My employer has not paid my salary for two months. What can I do?");
await act(async () => { container.querySelector("#q").dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })); });
await waitFor(() => has("Analyse — a few quick questions"), "enter clarify");
check("Enter key submits the question", has("In which province is your workplace?"));
await completeWagesClarify(["Punjab", "Some", "2 months"]);
check("Enter-submitted flow reaches cited answer", has("Payment of Wages"));
const hist = JSON.parse(w.localStorage.getItem("adlai-history") || "[]");
check("history recorded exactly one entry for the flow", hist.length === 1);

// ============ voice graceful failure ============
await render("/");
alertCalls = 0;
await click(byText("button", "Voice input"));
check("voice unsupported shows inline message, no alert", has("Voice input is not supported") && alertCalls === 0);

// ============ BYOK save/validate/remove + key never exported ============
await render("/");
await setValue(container.querySelector("input[type=password]"), "sk-test-123");
const baseInput = all("input").find((i: any) => i.value === "https://api.openai.com/v1");
await setValue(baseInput, "notaurl");
await click(byText("button", "Save in browser"));
check("BYOK invalid base URL rejected, nothing saved", has("Base URL must be a valid https") && !w.localStorage.getItem("adlai-byok-key"));
await setValue(baseInput, "https://api.openai.com/v1");
await click(byText("button", "Save in browser"));
check("BYOK save persists key + confirmation", w.localStorage.getItem("adlai-byok-key") === "sk-test-123" && has("Saved in this browser"));
check("BYOK key input is masked (password type)", container.querySelector("input[type=password]")?.value === "sk-test-123");
await click(byText("button", "Unpaid wages (English)"));
await waitFor(() => has("Analyse — a few quick questions"), "byok wages clarify");
await completeWagesClarify(["Punjab", "Some", "2 months"]);
check("invalid BYOK key shows fallback note with verified answer", has("Your LLM key could not be used") && has("Payment of Wages"));
await click(byText("button", "Not clear"));
blobs.length = 0;
await click(byText("button", "Export feedback"));
const expText = blobs.length ? await blobs[blobs.length - 1].text() : "";
check("exported feedback JSON parses and never contains the API key", expText.includes("not-clear") && !expText.includes("sk-test-123"));
await click(byText("button", "Remove key"));
check("BYOK remove clears storage + input", !w.localStorage.getItem("adlai-byok-key") && container.querySelector("input[type=password]")?.value === "");

// ============ corrupted / blocked storage ============
w.localStorage.setItem("adlai-history", "{broken json");
w.localStorage.setItem("adlai-review-decisions", "[1,2,3]");
await render("/");
check("corrupted history storage does not crash Home", has("AdlAI in action") && has("No questions yet"));
await render("/review");
check("corrupted review decisions do not crash Review", has("Legal review"));
const realLS = Object.getOwnPropertyDescriptor(w, "localStorage") || Object.getOwnPropertyDescriptor(Object.getPrototypeOf(w), "localStorage");
Object.defineProperty(w, "localStorage", { configurable: true, get() { throw new Error("blocked"); } });
try {
  await render("/");
  check("blocked localStorage does not white-screen", has("AdlAI in action"));
} finally {
  if (realLS) Object.defineProperty(w, "localStorage", realLS); else delete (w as any).localStorage;
}

// ============ constitution ============
await render("/constitution");
await setValue(container.querySelector("input[aria-label='Search articles']"), "equality");
check("constitution search filters index", has("Article 25") && !has("Article 280"));
await setValue(container.querySelector("input[aria-label='Search articles']"), "zzzz");
check("constitution empty search shows empty state", has("No articles match"));
await setValue(container.querySelector("input[aria-label='Search articles']"), "");
await click(byText("button", "Art. 9"));
check("constitution article button selects detail", has("Article 9 — Security of person"));
await click(byText("a", "Ask AdlAI about this article"));
await waitFor(() => has("Cited provisions"), "constitution ask answer");
check("constitution Ask link runs the article question", has("Article 9") && has("Cited provisions"));

// ============ laws / sources / glossary ============
await render("/laws");
await setValue(container.querySelector("input[aria-label='Search laws']"), "wages");
check("laws search filters catalogue", has("Payment of Wages Act") && !has("Constitution of the Islamic Republic"));
await setValue(container.querySelector("input[aria-label='Search laws']"), "");
await click(byText("button", "Cyber"));
check("laws category filter works", has("Prevention of Electronic Crimes") && !has("Payment of Wages Act"));
await setValue(container.querySelector("input[aria-label='Search laws']"), "zzzz");
check("laws empty search shows empty state", has("No laws match"));
await render("/sources");
await setValue(container.querySelector("input[aria-label='Search sources']"), "wages");
check("sources search filters entries", /[1-9]\d* entries shown/.test(text()) && /wages/i.test(text()));
await setValue(container.querySelector("input[aria-label='Search sources']"), "zzzzqq");
check("sources empty search shows empty state", has("No sources match"));
await render("/glossary");
await setValue(container.querySelector("input[aria-label='Search glossary']"), "ضمانت");
check("glossary search matches Urdu text (bail)", has("bail") && has("Release of an accused"));
await setValue(container.querySelector("input[aria-label='Search glossary']"), "zzzz");
check("glossary empty search shows empty state", has("No glossary term matches"));

// ============ judiciary router ============
await render("/judiciary");
const selects = () => all("select");
await setValue(selects()[0], "Cybercrime");
check("judiciary router: Cybercrime -> FIA forum", has("FIA Cyber Crime"));
await setValue(selects()[2], "Yes — immediate");
check("judiciary urgent warning appears", has("call police 15"));
await setValue(selects()[0], "Consumer complaint");
await setValue(selects()[1], "Sindh");
check("judiciary consumer province note for non-Punjab", has("Province note"));
await click(byText("button", "Reset router"));
check("judiciary reset restores defaults", selects()[0].value === "Wages claim" && selects()[1].value === "Punjab" && selects()[2].value === "No" && has("Payment of Wages Act s.15"));

// ============ review actions ============
await render("/review");
const firstSel = all("select")[0];
const firstId = firstSel.getAttribute("aria-label").replace("Decision for ", "");
await setValue(firstSel, "approved");
const dec = JSON.parse(w.localStorage.getItem("adlai-review-decisions") || "{}");
check("review decision persists to storage + counts update", dec[firstId] === "approved" && has("1 approved"));
const allRows = all("select").length;
await click(byText("button", "pending"));
check("review pending filter narrows table", all("select").length < allRows);
await click(byText("button", "Run in-browser evaluation"));
await waitFor(() => /Result: \d+\/20 passed/.test(text()), "evaluation result", 15000);
check("review evaluation runs and reports result", /Result: \d+\/20 passed/.test(text()));
blobs.length = 0; downloads.length = 0;
await click(byText("button", "Export review decisions"));
const decText = blobs.length ? await blobs[blobs.length - 1].text() : "";
check("review export downloads decisions JSON", decText.includes("approved") && downloads.some(d => d.download === "hamna-review-decisions.json"));

// ============ help / plans / research / about content ============
await render("/help");
const ext = all("a").find((a: any) => (a.href || "").includes("pakistanbarcouncil.org"));
check("help external legal-aid link present with _blank", !!ext && ext.target === "_blank");
await click(byText("a", "See wage laws in registry"));
check("help internal link navigates to Laws", has("Laws catalogue"));
await render("/plans");
check("plans freemium honest pricing (no invented prices)", has("Pilot pricing to be announced") && !/PKR|Rs\.\s?\d/.test(text()));
await render("/research");
check("research shows 361 litigants evidence", has("361 litigants"));
await render("/about");
check("about shows team incl. Talha CTO", has("Talha Pasha") && has("CTO"));

// ============ language persistence + RTL across pages ============
await render("/");
await click(byText("button", "Roman Urdu"));
await render("/");
check("language persists across remount", navText().includes("Poochhen"));
await click(byText("button", "اردو"));
await click(all("nav a").find((a: any) => a.textContent.trim() === "لغت"));
check("RTL holds on Glossary page in Urdu", has("Legal glossary") && document.documentElement.dir === "rtl");

// ============ hash deep link ============
w.localStorage.setItem("adlai-lang", "en");
w.location.hash = "#/laws";
if (root) { await act(async () => root.unmount()); }
document.body.innerHTML = `<div id="root"></div>`;
container = document.getElementById("root");
root = createRoot(container);
await act(async () => { root.render(React.createElement(HashRouter, null, React.createElement(App))); });
await flush();
check("HashRouter deep link #/laws renders Laws", has("Laws catalogue"));
w.location.hash = "";

console.log(`\nUI TOTAL: ${passed}/${total} passed`);
process.exit(passed === total ? 0 : 1);
