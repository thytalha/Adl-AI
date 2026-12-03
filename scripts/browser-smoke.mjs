// Real-browser smoke test (Playwright + Chromium): loads the production
// build, visits every route, fails on console/page errors, exercises the
// persona flow, and checks mobile (375px) horizontal overflow.
// Run: npm run build && npm run test:browser
import { chromium } from "playwright-core";
import { spawn } from "node:child_process";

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
  await page.getByText("Cited provisions").waitFor();
  const body = await page.locator("main").textContent();
  check("browser tenant flow reaches cited answer", body.includes("Punjab Rented Premises") && body.includes("Documents checklist"));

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
  await mp.getByText("Hawala shuda dafaat").waitFor();
  const overflowAns = await mp.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(`mobile 375px answer has no horizontal overflow (${overflowAns}px)`, overflowAns <= 1);
  check("mobile flow has no page errors", mErrors.length === 0);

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
