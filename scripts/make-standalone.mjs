// Builds AdlAI_Standalone.html: one self-contained file with the app's
// JS and CSS inlined, so it opens by double-clicking (file://) with no
// server, no npm and no internet. Run `npm run build` first, or use
// `npm run build:standalone` which does both.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = join(root, "dist", "index.html");
if (!existsSync(distIndex)) {
  console.error("dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}
let html = readFileSync(distIndex, "utf8");

// Inline the JS bundle.
const jsMatch = html.match(/<script[^>]*src="\.\/assets\/([^"]+\.js)"[^>]*><\/script>/);
if (!jsMatch) { console.error("JS bundle reference not found in dist/index.html"); process.exit(1); }
const js = readFileSync(join(root, "dist", "assets", jsMatch[1]), "utf8")
  .replace(/<\/script/gi, "<\\/script");
html = html.replace(jsMatch[0], () => `<script type="module">\n${js}\n</script>`);

// Inline the CSS bundle.
const cssMatch = html.match(/<link[^>]*href="\.\/assets\/([^"]+\.css)"[^>]*>/);
if (!cssMatch) { console.error("CSS bundle reference not found in dist/index.html"); process.exit(1); }
const css = readFileSync(join(root, "dist", "assets", cssMatch[1]), "utf8")
  .replace(/<\/style/gi, "<\\/style");
html = html.replace(cssMatch[0], () => `<style>\n${css}\n</style>`);

if (/\.\/assets\//.test(html)) { console.error("Standalone file still references external assets"); process.exit(1); }

const out = join(root, "AdlAI_Standalone.html");
writeFileSync(out, html);
console.log(`Wrote ${out} (${(html.length / 1024).toFixed(0)} KB). Double-click it to open AdlAI — no server needed.`);
