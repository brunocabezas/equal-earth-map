#!/usr/bin/env node
// Checks the weight of the built site against the budget in WEBAPP.md §2.
// This atlas is served from the repo root, not a dist/ folder. Sizes are gzipped.
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "..");
const KB = 1024;
const LIMITS = {
  html: 30 * KB,
  css: 25 * KB,
  // App, one language, D3, and TopoJSON sit over the 60 KB JS budget; see AGENTS.md.
  js: 75 * KB,
  fonts: 85 * KB,
  data: 300 * KB,
};

function htmlPages(dir = ROOT, prefix = "") {
  const pages = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === ".tmp" || entry.name === "docs")
      continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) pages.push(...htmlPages(path.join(dir, entry.name), rel));
    else if (entry.name.endsWith(".html")) pages.push(rel);
  }
  return pages;
}

const HTML = htmlPages();
const CSS = ["styles.css"];
const JS = [
  "dist/lang-init.js",
  "dist/site-config.js",
  "dist/analytics.js",
  "dist/i18n.js",
  "dist/url-state.js",
  "dist/app.js",
  "vendor/d3.min.js",
  "vendor/topojson.min.js",
  "version.js",
];
const LOCALES = ["en", "es", "fr", "pt", "ar", "zh", "ru"].map((id) => `dist/i18n/${id}.js`);
const FONTS = ["fonts/source-sans-3-latin.woff2", "fonts/source-serif-4-latin.woff2"];
const DATA = ["data/countries-preview.json", "data/countries-50m.json"];

const size = (file) => gzipSync(fs.readFileSync(path.join(ROOT, file))).length;
const kb = (n) => `${(n / KB).toFixed(1)} KB`;
const problems = [];
const check = (name, bytes, limit) => {
  if (bytes > limit) problems.push(`${name}: ${kb(bytes)}, the limit is ${kb(limit)}`);
};

for (const file of [...HTML, ...CSS, ...JS, ...LOCALES, ...FONTS, ...DATA]) {
  if (!fs.existsSync(path.join(ROOT, file))) throw new Error(`${file} is missing: run bun run build first`);
}

for (const file of HTML) check(file, size(file), LIMITS.html);
const css = CSS.reduce((n, file) => n + size(file), 0);
const locale = Math.max(...LOCALES.map(size));
const js = JS.reduce((n, file) => n + size(file), 0) + locale;
const fonts = FONTS.reduce((n, file) => n + size(file), 0);
const data = DATA.reduce((n, file) => n + size(file), 0);
check("CSS, total", css, LIMITS.css);
check("JavaScript, total", js, LIMITS.js);
check("Latin fonts, first view", fonts, LIMITS.fonts);
check("First-view data", data, LIMITS.data);

console.log(
  `HTML ${kb(size("index.html"))} · CSS ${kb(css)} · JavaScript ${kb(js)} · fonts ${kb(fonts)} · data ${kb(data)}`,
);
if (problems.length) {
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
