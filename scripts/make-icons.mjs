// Generates the PWA icons in public/icons/ by screenshotting an inline
// SVG page with playwright-core (already a devDependency). Local-only
// tooling: run manually after changing the logo mark; the PNGs are
// committed as plain files in public/. Usage: node scripts/make-icons.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "icons");
mkdirSync(outDir, { recursive: true });

// Forest-green (forest-800 #1E4D3A) rounded square with a white serif
// "A" and a gold underline — matches the app header logo block. The
// glyph sits inside the maskable safe zone (central 80%).
function iconHtml(size) {
  const radius = Math.round(size * 0.2);
  const font = Math.round(size * 0.62);
  const barW = Math.round(size * 0.34);
  const barH = Math.max(4, Math.round(size * 0.045));
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;padding:0;background:transparent}
    .icon{width:${size}px;height:${size}px;border-radius:${radius}px;background:#1E4D3A;display:flex;flex-direction:column;align-items:center;justify-content:center}
    .a{font-family:Georgia,'Times New Roman',serif;font-weight:700;color:#fff;font-size:${font}px;line-height:1}
    .bar{width:${barW}px;height:${barH}px;background:#C19A3A;border-radius:${barH}px;margin-top:${Math.round(size * 0.03)}px}
  </style></head><body><div class="icon"><div class="a">A</div><div class="bar"></div></div></body></html>`;
}

const browser = await chromium.launch();
try {
  for (const size of [192, 512]) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(iconHtml(size), { waitUntil: "load" });
    const out = join(outDir, `icon-${size}.png`);
    await page.screenshot({ path: out, omitBackground: true });
    console.log(`Wrote ${out}`);
    await page.close();
  }
} finally {
  await browser.close();
}
