/**
 * Archive integrity, privacy, and performance-budget verifier.
 * Run with: node scripts/verify.mjs
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const errors = [];
const warnings = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Load data.js in isolated sandbox
const dataCode = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
const ctx = { window: {} };
vm.runInNewContext(dataCode, ctx);
const data = ctx.window.SITE_DATA;
assert(Boolean(data && Array.isArray(data.photos)), "SITE_DATA.photos missing");

const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
const appCode = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");

// 2. Ensure zero placeholder contact details or inaccurate "uncompressed" claims
const forbiddenPatterns = [
  [/hello@example\.com/i, "Placeholder email found"],
  [/your-username/i, "Placeholder social username found"],
  [/uncompressed original/i, "Inaccurate 'uncompressed original' claim found"],
  [/zero-compression/i, "Inaccurate 'zero-compression' claim found"],
  [/fonts\.googleapis\.com/i, "External Google Fonts link still present"],
];

for (const [fileName, text] of [
  ["index.html", html],
  ["data.js", dataCode],
  ["styles.css", css],
  ["app.js", appCode],
]) {
  for (const [re, label] of forbiddenPatterns) {
    if (re.test(text)) {
      errors.push(`${label} in ${fileName}`);
    }
  }
}

// 3. Verify all DOM IDs referenced via $("...") in app.js exist in index.html
const usedIds = [...new Set([...appCode.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]))];
for (const id of usedIds) {
  assert(html.includes(`id="${id}"`), `Missing DOM id="${id}" in index.html`);
}

// 4. Verify photos, responsive AVIF/WebP variants, and EXIF privacy hygiene
const privateSerials = [Buffer.from("7221468"), Buffer.from("20194281")];
for (const p of data.photos) {
  const origPath = path.join(ROOT, p.src);
  assert(fs.existsSync(origPath), `Original photo missing: ${p.src}`);
  if (fs.existsSync(origPath)) {
    const buf = fs.readFileSync(origPath);
    for (const needle of privateSerials) {
      assert(!buf.includes(needle), `Private serial number still present in ${p.src}`);
    }
    assert(!buf.includes(Buffer.from("Nikon\0")), `Nikon MakerNote still present in ${p.src}`);
    assert(!buf.includes(Buffer.from("http://ns.adobe.com/xap")), `XMP segment still present in ${p.src}`);
  }

  for (const w of p.widths) {
    for (const ext of ["avif", "webp"]) {
      const vPath = path.join(ROOT, `${p.variantBase}-${w}.${ext}`);
      assert(fs.existsSync(vPath), `Missing responsive variant: ${p.variantBase}-${w}.${ext}`);
    }
  }

  assert(html.includes(`data-id="${p.id}"`), `Static HTML missing article for photo id="${p.id}"`);
  assert(html.includes(`href="${p.src}"`), `Static HTML missing direct link to ${p.src}`);
}

// 5. Verify OG cover, icons, fonts, and SEO files
const ogPath = path.join(ROOT, "og", "cover.jpg");
assert(fs.existsSync(ogPath), "Missing og/cover.jpg");
if (fs.existsSync(ogPath)) {
  const ogBytes = fs.statSync(ogPath).size;
  assert(ogBytes < 300 * 1024, `og/cover.jpg exceeds 300 KB (${(ogBytes / 1024).toFixed(1)} KB)`);
}

for (const reqFile of [
  "og/apple-touch-icon.png",
  "og/icon-512.png",
  "site.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "404.html",
  "fonts/cormorant-garamond-400.woff2",
  "fonts/cormorant-garamond-400-italic.woff2",
  "fonts/plus-jakarta-sans-400.woff2",
  "fonts/jetbrains-mono-400.woff2",
]) {
  assert(fs.existsSync(path.join(ROOT, reqFile)), `Missing required asset: ${reqFile}`);
}

// 6. Check First-Viewport Performance Budget (< 500 KB)
const firstHeroAvif = fs.statSync(path.join(ROOT, "photos/variants/Z6I_0586-1920.avif")).size;
const fontsBytes = [
  "fonts/cormorant-garamond-400.woff2",
  "fonts/cormorant-garamond-400-italic.woff2",
  "fonts/plus-jakarta-sans-400.woff2",
  "fonts/jetbrains-mono-400.woff2",
].reduce((acc, f) => acc + fs.statSync(path.join(ROOT, f)).size, 0);
const coreCodeBytes =
  fs.statSync(path.join(ROOT, "index.html")).size +
  fs.statSync(path.join(ROOT, "styles.css")).size +
  fs.statSync(path.join(ROOT, "data.js")).size +
  fs.statSync(path.join(ROOT, "app.js")).size;

const firstViewportTotal = firstHeroAvif + fontsBytes + coreCodeBytes;
assert(
  firstViewportTotal < 500 * 1024,
  `First viewport exceeds 500 KB budget (${(firstViewportTotal / 1024).toFixed(1)} KB)`
);

// Summary output
console.log(
  JSON.stringify(
    {
      ok: errors.length === 0,
      checkedDomIds: usedIds.length,
      photosVerified: data.photos.length,
      firstViewportBudgetKB: {
        hero1920Avif: +(firstHeroAvif / 1024).toFixed(1),
        selfHostedFonts: +(fontsBytes / 1024).toFixed(1),
        htmlCssJsUncompressed: +(coreCodeBytes / 1024).toFixed(1),
        total: +(firstViewportTotal / 1024).toFixed(1),
        budgetLimit: 500,
      },
      ogCoverKB: fs.existsSync(ogPath) ? +(fs.statSync(ogPath).size / 1024).toFixed(1) : null,
      errors,
      warnings,
    },
    null,
    2
  )
);

if (errors.length > 0) {
  process.exit(1);
}
