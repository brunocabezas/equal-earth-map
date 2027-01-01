#!/usr/bin/env node
// Checks the built site with axe against WCAG 2.2 AA, on a phone and on a desktop, that no page
// scrolls sideways, and that no page has a script error or a file of its own that doesn't load.
// Run it after `bun run build`, with CHROME set to a Chrome binary.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { open, sleep } from "./lib/chrome.mjs";

const PORT = process.env.PORT ?? 8778;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const root = path.resolve(import.meta.dirname, "..");
const axe = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const PAGES = [
  { url: "/" },
  { url: "/es/" },
  { url: "/fr/" },
  { url: "/pt/" },
  { url: "/ar/" },
  { url: "/zh/" },
  { url: "/ru/" },
  { url: "/country/france/" },
  { url: "/es/country/france/" },
  { url: "/fr/country/france/" },
  { url: "/pt/country/france/" },
  { url: "/ar/country/france/" },
  { url: "/zh/country/france/" },
  { url: "/ru/country/france/" },
  { url: "/?about=open", name: "About" },
  {
    url: "/",
    name: "download menu",
    before: `(() => {
      const menu = document.querySelector("#download-menu");
      if (menu && getComputedStyle(menu).display !== "none") menu.setAttribute("open", "");
      else document.querySelector("#about-open")?.click();
    })()`,
  },
  {
    url: "/",
    name: "layers",
    before: `document.querySelector("#atlas-controls-toggle")?.click()`,
  },
  {
    url: "/",
    name: "language menu",
    before: `document.querySelector("#lang-toggle")?.click()`,
  },
  {
    url: "/",
    name: "search",
    before: `(() => {
      const toggle = document.querySelector("#search-toggle");
      if (toggle && getComputedStyle(toggle).display !== "none") toggle.click();
      const input = document.querySelector("#search");
      if (!(input instanceof HTMLInputElement)) return;
      input.focus();
      input.value = "Africa";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`,
  },
  { url: "/404.html" },
];
const SIZES = [
  { width: 320, height: 700, mobile: true },
  { width: 1440, height: 900, mobile: false },
];

/** Collects uncaught errors, and files of this site that are missing or fail to load. */
async function watchErrors(page) {
  const errors = [];
  const own = new Map();
  page.on("Runtime.exceptionThrown", ({ exceptionDetails: e }) => {
    const [what, where = ""] = (e.exception?.description ?? `${e.text} ${e.exception?.value ?? ""}`).split("\n");
    errors.push(`script error: ${what.trim()} ${where.trim()}`.trim());
  });
  page.on("Network.requestWillBeSent", ({ requestId, request }) => {
    const { origin, pathname } = new URL(request.url);
    if (origin === ORIGIN) own.set(requestId, pathname);
  });
  page.on("Network.responseReceived", ({ requestId, response }) => {
    if (own.has(requestId) && response.status >= 400) errors.push(`${response.status}: ${own.get(requestId)}`);
  });
  // Leaving a page cancels what it was still loading: that isn't a failure.
  page.on("Network.loadingFailed", ({ requestId, errorText, blockedReason, canceled }) => {
    if (own.has(requestId) && !canceled) errors.push(`${blockedReason ?? errorText}: ${own.get(requestId)}`);
  });
  await page.send("Runtime.enable");
  await page.send("Network.enable");
  return errors;
}

const up = async () => (await fetch(`${ORIGIN}/`).catch(() => null))?.ok;
if (await up()) {
  console.error(`Port ${PORT} is already in use: stop that server or set PORT`);
  process.exit(1);
}
const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], {
  cwd: root,
  stdio: "ignore",
});
let failed = 0;
try {
  for (let i = 0; i < 50 && !(await up()); i++) await sleep(200);
  if (!(await up())) throw new Error("local server did not start");
  await Promise.all(
    SIZES.map(async ({ width, height, mobile }) => {
      const page = await open(width, height, 1, mobile);
      try {
        const errors = await watchErrors(page);
        await page.send("Network.setBlockedURLs", {
          urls: ["*gc.zgo.at*", "*goatcounter.com*", "*posthog.com*"],
        });
        for (const { url, name = "", before } of PAGES) {
          await page.go(`${ORIGIN}${url}`, 2500);
          if (before) await page.run(before);
          await sleep(400);
          await page.run(`${axe};0`);
          const { violations, checks, wide } = await page.run(`axe
            .run(document, { runOnly: ${JSON.stringify(TAGS)} })
            .then((r) => ({
              checks: r.passes.length,
              wide: document.documentElement.scrollWidth > innerWidth,
              violations: r.violations.map((v) => ({
                id: v.id, help: v.help, n: v.nodes.length, first: v.nodes[0].target.join(" "),
              })),
            }))`);
          const broken = [...new Set(errors.splice(0))];
          const bad = violations.length + (wide ? 1 : 0) + broken.length;
          failed += bad;
          console.log(`${bad ? "✗" : "✓"} ${width}px ${url} ${name} (${checks} rules passed)`);
          if (wide) console.error("    scrolls sideways");
          for (const error of broken) console.error(`    ${error}`);
          for (const v of violations) console.error(`    ${v.id}: ${v.help} (${v.n}), first: ${v.first}`);
        }
      } finally {
        await page.close();
      }
    }),
  );
} finally {
  server.kill();
}
if (failed) {
  console.error(`${failed} problem(s)`);
  process.exit(1);
}
