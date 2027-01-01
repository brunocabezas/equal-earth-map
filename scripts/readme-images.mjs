#!/usr/bin/env node
// Takes the README pictures (docs/readme/*.webp) from the running site.
//
//   bun run build && bun run serve
//   CHROME=/path/to/chrome bun run readme:images
import fs from "node:fs";
import path from "node:path";
import { open, sleep } from "./lib/chrome.mjs";

const BASE = process.env.BASE ?? "http://127.0.0.1:8777";
const OUT = path.resolve(import.meta.dirname, "../docs/readme");
fs.mkdirSync(OUT, { recursive: true });

async function shot(page, name) {
  const image = await page.send("Page.captureScreenshot", { format: "webp", quality: 82 });
  const file = path.join(OUT, `${name}.webp`);
  fs.writeFileSync(file, Buffer.from(image.data, "base64"));
  console.log(`${name}.webp ${Math.round(fs.statSync(file).size / 1024)} KB`);
}

const desktop = await open(1366, 820, 1, false);
try {
  await desktop.go(`${BASE}/`, 3500);
  await shot(desktop, "opening");
  await desktop.go(`${BASE}/country/france/`, 3500);
  await shot(desktop, "country");
  await desktop.go(`${BASE}/`, 3000);
  await desktop.run(`document.querySelector("#download-menu > summary")?.click()`);
  await sleep(400);
  await shot(desktop, "download");
} finally {
  await desktop.close();
}

const phone = await open(375, 812, 1, true);
try {
  await phone.go(`${BASE}/`, 5000);
  await shot(phone, "phone");
} finally {
  await phone.close();
}

const total = ["opening", "country", "download", "phone"].reduce(
  (sum, name) => sum + fs.statSync(path.join(OUT, `${name}.webp`)).size,
  0,
);
console.log(`total ${Math.round(total / 1024)} KB`);
if (total > 1024 * 1024) throw new Error("README pictures are over 1 MB together");
