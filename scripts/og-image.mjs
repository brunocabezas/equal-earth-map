#!/usr/bin/env node
// Draws the 1200×630 share image from the running atlas, with the site address
// and a short call to action. Run after the atlas is built and served:
//
//   bun run build && bun run serve          in one terminal
//   CHROME=/path/to/chrome node scripts/og-image.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { open } from "./lib/chrome.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const BASE = process.env.BASE ?? "http://127.0.0.1:8777";
const OUT = path.join(ROOT, "og-image.jpg");

const page = await open(1200, 630, 1, false);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "eem-og-"));
try {
  await page.go(`${BASE}/`, 3500);
  const map = await page.send("Page.captureScreenshot", { format: "png" });
  const mapFile = path.join(dir, "map.png");
  fs.writeFileSync(mapFile, Buffer.from(map.data, "base64"));
  const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      @font-face {
        font-family: "Source Serif 4";
        src: url("file://${ROOT}/fonts/source-serif-4-latin.woff2") format("woff2");
        font-weight: 200 900;
      }
      @font-face {
        font-family: "Source Sans 3";
        src: url("file://${ROOT}/fonts/source-sans-3-latin.woff2") format("woff2");
        font-weight: 200 900;
      }
      html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #032f34; }
      .card {
        position: relative;
        width: 1200px;
        height: 630px;
        background: #032f34 url("file://${mapFile}") center / cover no-repeat;
      }
      .band {
        position: absolute;
        inset: auto 0 0 0;
        height: 168px;
        background: #032f34;
        color: #edf6f9;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 48px;
        box-sizing: border-box;
      }
      h1 {
        margin: 0;
        font: 650 56px/1 "Source Serif 4", Georgia, serif;
        letter-spacing: -0.03em;
      }
      p {
        margin: 8px 0 0;
        font: 550 24px/1.2 "Source Sans 3", sans-serif;
      }
      .cta {
        padding: 12px 20px;
        border-radius: 999px;
        background: #edf6f9;
        color: #054a52;
        font: 650 24px/1 "Source Sans 3", sans-serif;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="band">
        <div>
          <h1>Equal Earth</h1>
          <p>equalearthatlas.com · True-size world atlas</p>
        </div>
        <div class="cta">Explore the map</div>
      </div>
    </div>
  </body>
</html>
`;
  const file = path.join(dir, "og.html");
  fs.writeFileSync(file, html);
  await page.go(`file://${file}`, 1200);
  const shot = await page.send("Page.captureScreenshot", { format: "jpeg", quality: 86 });
  const buf = Buffer.from(shot.data, "base64");
  if (buf.length > 300 * 1024) throw new Error(`OG image is ${Math.round(buf.length / 1024)} KB`);
  fs.writeFileSync(OUT, buf);
  console.log(`og-image.jpg ${Math.round(buf.length / 1024)} KB`);
} finally {
  await page.close();
  fs.rmSync(dir, { recursive: true, force: true });
}
