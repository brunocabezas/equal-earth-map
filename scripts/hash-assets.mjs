#!/usr/bin/env node
// Copies CSS and JS to names that include a content hash, then points every HTML page at those copies.
// Source files stay unhashed. A previous manifest is undone first so a rebuild can run twice.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const MANIFEST = path.join(ROOT, "asset-manifest.json");
const ASSETS = [
  "styles.css",
  "version.js",
  "dist/lang-init.js",
  "dist/site-config.js",
  "dist/analytics.js",
  "dist/i18n.js",
  "dist/i18n/en.js",
  "dist/i18n/es.js",
  "dist/i18n/fr.js",
  "dist/i18n/pt.js",
  "dist/i18n/ar.js",
  "dist/i18n/zh.js",
  "dist/i18n/ru.js",
  "dist/url-state.js",
  "dist/app.js",
  "vendor/d3.min.js",
  "vendor/topojson.min.js",
];

const read = (file) => fs.readFileSync(path.join(ROOT, file));
const hashName = (file, bytes) => {
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 8);
  const ext = path.extname(file);
  return `${file.slice(0, -ext.length)}.${hash}${ext}`;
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

function rewriteHtml(replace) {
  for (const file of htmlPages()) {
    const full = path.join(ROOT, file);
    const before = fs.readFileSync(full, "utf8");
    const after = replace(before);
    if (after !== before) fs.writeFileSync(full, after);
  }
}

function swap(html, from, to) {
  return html.replaceAll(`"/${from}"`, `"/${to}"`).replaceAll(`"/${from}?`, `"/${to}?`);
}

if (fs.existsSync(MANIFEST)) {
  const previous = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  rewriteHtml((html) => {
    let next = html;
    for (const [from, to] of Object.entries(previous)) next = swap(next, to, from);
    return next;
  });
  for (const hashed of Object.values(previous)) {
    fs.rmSync(path.join(ROOT, hashed), { force: true });
  }
}

const manifest = {};
for (const file of ASSETS) {
  if (!fs.existsSync(path.join(ROOT, file))) throw new Error(`${file} is missing: run bun run build first`);
  const bytes = read(file);
  const hashed = hashName(file, bytes);
  fs.mkdirSync(path.dirname(path.join(ROOT, hashed)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, hashed), bytes);
  manifest[file] = hashed;
}

rewriteHtml((html) => {
  let next = html;
  for (const [from, to] of Object.entries(manifest)) next = swap(next, from, to);
  return next;
});

fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Hashed ${ASSETS.length} CSS and JS files`);
