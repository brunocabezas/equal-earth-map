#!/usr/bin/env node
// Joins the page's own scripts into one minified file, dist/atlas.js, in the order they depend on each
// other. The language pack stays apart: each page loads its own. Run it again after stamping version.js.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PARTS = [
  "dist/site-config.js",
  "version.js",
  "dist/analytics.js",
  "dist/i18n.js",
  "dist/url-state.js",
  "dist/sizes.js",
  "dist/app.js",
];
const JOINED = "dist/atlas.joined.js";

for (const file of PARTS) {
  if (!fs.existsSync(path.join(ROOT, file))) throw new Error(`${file} is missing: run bun run build first`);
}
const source = PARTS.map((file) => fs.readFileSync(path.join(ROOT, file), "utf8")).join("\n;\n");
fs.writeFileSync(path.join(ROOT, JOINED), source);
const built = spawnSync("bun", ["build", JOINED, "--outfile", "dist/atlas.js", "--minify", "--format=iife"], {
  cwd: ROOT,
  encoding: "utf8",
});
fs.rmSync(path.join(ROOT, JOINED));
if (built.status !== 0) throw new Error(`The atlas script did not build: ${built.stderr || built.error}`);
console.log(`Joined ${PARTS.length} scripts into dist/atlas.js`);
