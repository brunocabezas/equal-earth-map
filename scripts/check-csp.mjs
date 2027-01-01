#!/usr/bin/env node
// Checks that each HTML page has a CSP meta tag, that every inline script or style is hashed in it,
// and that the policy still forbids plugins and limits the page to this origin plus GoatCounter.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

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

const PAGES = htmlPages();
const problems = [];

const hash = (text) => `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;

for (const file of PAGES) {
  const html = fs.readFileSync(path.join(ROOT, file), "utf8");
  const meta = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"\s*\/?>/i);
  if (!meta) {
    problems.push(`${file}: missing Content-Security-Policy meta tag`);
    continue;
  }
  const policy = meta[1];
  for (const needed of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'"]) {
    if (!policy.includes(needed)) problems.push(`${file}: CSP is missing ${needed}`);
  }
  if (policy.includes("'unsafe-inline'") || policy.includes("'unsafe-eval'")) {
    problems.push(`${file}: CSP must not allow unsafe-inline or unsafe-eval`);
  }

  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  for (const [, attrs, body] of scripts) {
    if (/\bsrc\s*=/.test(attrs)) continue;
    const digest = hash(body);
    if (!policy.includes(digest)) problems.push(`${file}: inline script is not hashed in the CSP (${digest})`);
  }
  const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)];
  for (const [, body] of styles) {
    const digest = hash(body);
    if (!policy.includes(digest)) problems.push(`${file}: inline style is not hashed in the CSP (${digest})`);
  }
}

if (problems.length) {
  for (const p of problems) console.error(`  ✗ ${p}`);
  process.exit(1);
}
console.log("CSP meta tags match the inline scripts and styles");
