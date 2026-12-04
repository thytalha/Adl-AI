// Real-browser smoke test (Playwright + Chromium): loads the production
// build, visits every route, fails on console/page errors, exercises the
// persona flow, and checks mobile (375px) horizontal overflow.
// Run: npm run build && npm run test:browser
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const PORT = 4173;
const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let passed = 0, total = 0;
function check(name, ok) { total++; if (ok) passed++; console.log(`${ok ? "PASS" : "FAIL"} ${name}`); }

try {
  for (let i = 0; i < 50; i++) { try { const r = await fetch(`http://localhost:${PORT}/`); if (r.ok) break; } catch {} await sleep(200); }
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(() => { try { localStorage.setItem("adlai-consent", "yes"); } catch {} });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push(String(e)));

  const ROUTES = ["/", "/constitution", "/laws", "/judiciary", "/sources", "/glossary", "/help", "/plans", "/research", "/review", "/about"];
  for (const r of ROUTES) {
    await page.goto(`http://localhost:${PORT}/#${r}`, { waitUntil: "networkidle" });
    const h = await page.locator("main h1, main h2").first().textContent().catch(() => "");
    check(`browser route ${r} renders (${(h || "").trim().slice(0, 40)})`, Boolean(h && h.trim().length > 2));
  }
  check("no console/page errors across all routes", errors.length === 0);
  if (errors.length) console.log("  errors:", errors.slice(0, 5));

  // Persona regression in a real browser: Tenant must keep English.
  await page.goto(`http://localhost:${PORT}/#/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Tenant/ }).click();
  await page.getByText("In which province is the rented property?").waitFor();
  const nav = await page.locator("nav a").allTextContents();
  check("browser PERSONA: Tenant keeps English UI", nav.map(s => s.trim()).includes("Ask") && !nav.map(s => s.trim()).includes("Poochhen"));
  await page.getByRole("button", { name: "Punjab", exact: true }).click();
  await page.getByRole("button", { name: "No", exact: true }).click();
  await page.getByRole("button", { name: "Neither", exact: true }).click();
  await page.getByRole("button", { name: "Get cited answer" }).click();
  await page.getByText("Cited provisions").first().waitFor();
  const body = await page.locator("main").textContent();
  check("browser tenant flow reaches cited answer", body.includes("Punjab Rented Premises") && body.includes("Documents checklist"));

  // Guided demo click-through: start -> clarify -> cited answer -> finish.
  await page.goto(`http://localhost:${PORT}/#/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Start demo" }).click();
  await page.getByText("Step 1 of 5").waitFor();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByText("Step 2 of 5").waitFor();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByText("Cited provisions").first().waitFor();
  const demoBody = await page.locator("main").textContent();
  check("browser demo reaches cited answer (Payment of Wages, step 3)", demoBody.includes("Step 3 of 5") && demoBody.includes("Payment of Wages"));
  await page.getByRole("button", { name: "Why this law?" }).first().click();
  await page.getByText("Matched terms from your question").waitFor();
  const whyBody = await page.locator("main").textContent();
  check("browser why-this-law expands with matched terms + Punjab logic", whyBody.includes("Selected for unpaid wages in Punjab"));
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByText("Step 4 of 5").waitFor();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByText("Step 5 of 5").waitFor();
  await page.getByRole("button", { name: "Finish", exact: true }).click();
  await sleep(300);
  const afterDemo = await page.locator("main").textContent();
  check("browser demo Finish exits, answer stays, no console errors", !afterDemo.includes("Step 5 of 5") && afterDemo.includes("Cited provisions") && errors.length === 0);
  if (errors.length) console.log("  demo errors:", errors.slice(0, 5));

  // Urdu RTL in real browser
  await page.getByRole("button", { name: "اردو", exact: true }).click();
  await sleep(300);
  const dir = await page.evaluate(() => document.documentElement.dir);
  check("browser Urdu sets document dir=rtl", dir === "rtl");

  // Mobile 375px overflow: home + answer
  const mob = await browser.newContext({ viewport: { width: 375, height: 667 } });
  await mob.addInitScript(() => { try { localStorage.setItem("adlai-consent", "yes"); } catch {} });
  const mp = await mob.newPage();
  const mErrors = [];
  mp.on("pageerror", e => mErrors.push(String(e)));
  await mp.goto(`http://localhost:${PORT}/#/`, { waitUntil: "networkidle" });
  const overflowHome = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`mobile 375px home has no horizontal overflow (${overflowHome}px)`, overflowHome <= 1);
  await mp.getByRole("button", { name: /Salary nahi mili/ }).click();
  await mp.getByText("Aap ki kaam ki jagah kis soobay mein hai?").waitFor();
  await mp.getByRole("button", { name: "Punjab", exact: true }).click();
  await mp.getByRole("button", { name: "Kuch hai", exact: true }).click();
  await mp.getByRole("button", { name: "2 mahinay", exact: true }).click();
  await mp.getByRole("button", { name: /Hawalay ke saath jawab/ }).click();
  await mp.getByText("Hawala shuda dafaat").first().waitFor();
  const overflowAns = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`mobile 375px answer has no horizontal overflow (${overflowAns}px)`, overflowAns <= 1);
  check("mobile flow has no page errors", mErrors.length === 0);

  // --- Feature 2: citizen handout print rendering ---
  await page.goto(`http://localhost:${PORT}/#/`, { waitUntil: "networkidle" });
  await page.evaluate(() => { try { localStorage.setItem("adlai-lang", "en"); } catch {} });
  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Tenant/ }).click();
  await page.getByText("In which province is the rented property?").waitFor();
  await page.getByRole("button", { name: "Punjab", exact: true }).click();
  await page.getByRole("button", { name: "No", exact: true }).click();
  await page.getByRole("button", { name: "Neither", exact: true }).click();
  await page.getByRole("button", { name: "Get cited answer" }).click();
  await page.getByText("Cited provisions").first().waitFor();
  await page.locator(".handout img.qr-img").waitFor({ state: "attached" }); // print-only: hidden on screen by design
  const qrSrc = await page.locator(".handout img.qr-img").getAttribute("src");
  check("browser handout QR img is a data:image URL", Boolean(qrSrc && qrSrc.startsWith("data:image")));
  await page.emulateMedia({ media: "print" });
  const handoutVisible = await page.locator(".handout").isVisible();
  const navHiddenInPrint = !(await page.locator("header nav").isVisible());
  const handoutText = await page.locator(".handout").textContent();
  check("browser print media: handout visible with QR + citation, nav hidden", handoutVisible && navHiddenInPrint && handoutText.includes("Punjab Rented Premises") && handoutText.includes("https://thytalha.github.io/Adl-AI/"));
  await page.emulateMedia({ media: "screen" });

  // --- Feature 3: evaluation evidence sheet print rendering ---
  await page.goto(`http://localhost:${PORT}/#/review`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Run evaluation", exact: true }).click();
  await page.locator(".eval-sheet").waitFor({ timeout: 20000 });
  const sheetText = await page.locator(".eval-sheet").textContent();
  check("browser eval sheet renders criteria + scenarios + corpus counts", sheetText.includes("Retrieval accuracy") && sheetText.includes("wages-en-punjab") && /Corpus: \d+ entries/.test(sheetText));
  await page.emulateMedia({ media: "print" });
  const sheetVisible = await page.locator(".eval-sheet").isVisible();
  const corpusTableHidden = !(await page.getByText("Corpus verification table").isVisible());
  const issueQueueHidden = !(await page.getByText("Issue queue (reported answers)").isVisible());
  check("browser print media: eval sheet visible, other Review sections hidden", sheetVisible && corpusTableHidden && issueQueueHidden);
  await page.emulateMedia({ media: "screen" });

  // --- Feature 6: PWA assets + offline service worker ---
  check("dist contains sw.js, manifest and icons", existsSync("dist/sw.js") && existsSync("dist/manifest.webmanifest") && existsSync("dist/icons/icon-192.png") && existsSync("dist/icons/icon-512.png"));
  const distManifest = JSON.parse(readFileSync("dist/manifest.webmanifest", "utf8"));
  check("dist manifest is installable-shaped (standalone, icons, theme)", distManifest.display === "standalone" && distManifest.theme_color === "#1E4D3A" && distManifest.icons.length >= 2);
  const swCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await swCtx.addInitScript(() => { try { localStorage.setItem("adlai-consent", "yes"); } catch {} });
  const swPage = await swCtx.newPage();
  await swPage.goto(`http://localhost:${PORT}/#/`, { waitUntil: "networkidle" });
  let swActive = false;
  for (let i = 0; i < 60 && !swActive; i++) {
    swActive = await swPage.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return Boolean(r && r.active); }).catch(() => false);
    if (!swActive) await sleep(250);
  }
  check("service worker registers and activates", swActive);
  await swPage.reload({ waitUntil: "networkidle" });
  let controlled = false;
  for (let i = 0; i < 40 && !controlled; i++) {
    controlled = await swPage.evaluate(() => Boolean(navigator.serviceWorker.controller)).catch(() => false);
    if (!controlled) await sleep(250);
  }
  const cacheHasShell = await swPage.evaluate(async () => {
    const keys = await caches.keys();
    for (const k of keys) { const c = await caches.open(k); if (await c.match("./index.html", { ignoreSearch: true })) return true; }
    return false;
  }).catch(() => false);
  check("service worker controls page and cache holds the shell", controlled && cacheHasShell);
  await swCtx.setOffline(true);
  await swPage.reload({ waitUntil: "load" }).catch(() => {});
  await swPage.getByText("AdlAI in action").waitFor({ timeout: 10000 }).catch(() => {});
  const offlineBody = await swPage.locator("body").textContent().catch(() => "");
  check("offline reload renders the app shell from cache", offlineBody.includes("AdlAI in action"));
  await swCtx.setOffline(false);
  await swCtx.close();

  // Standalone file:// check
  const fp = await ctx.newPage();
  const fErrors = [];
  fp.on("pageerror", e => fErrors.push(String(e)));
  await fp.goto(`file://${process.cwd()}/AdlAI_Standalone.html`, { waitUntil: "load" });
  await fp.getByText("AdlAI in action").waitFor({ timeout: 10000 }).catch(() => {});
  const fBody = await fp.locator("body").textContent();
  check("standalone file:// opens and renders home", fBody.includes("AdlAI") && fErrors.length === 0);

  await browser.close();
} finally {
  server.kill();
}
console.log(`\nBROWSER TOTAL: ${passed}/${total} passed`);
process.exit(passed === total ? 0 : 1);
