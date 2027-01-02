// Drives Chrome directly. The binary comes from CHROME, or from a common install name.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const TRIES = 3;
const START_TIMEOUT = 20_000;
const CLOSE_TIMEOUT = 10_000; // it usually takes less than one second

function chromeBinary() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"]) {
    for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  throw new Error("Set CHROME to a Chrome or Chromium binary");
}

async function start(log) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "equal-earth-chrome-"));
  const args = ["--headless", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars"];
  const extra = process.env.CHROME_ARGS?.split(" ").filter(Boolean) ?? [];
  const chrome = spawn(chromeBinary(), [...args, ...extra, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  let said = "";
  chrome.stderr.on("data", (d) => (said = (said + d).slice(-1000)));
  let ended = "";
  const gone = new Promise((done) => {
    chrome.once("error", (e) => done((ended = e.message)));
    chrome.once("exit", (code, signal) => done((ended = `it ended with ${signal ?? `code ${code}`}`)));
  });
  const portFile = path.join(profile, "DevToolsActivePort");
  const limit = Date.now() + START_TIMEOUT;
  while (!ended && !fs.existsSync(portFile) && Date.now() < limit) await sleep(100);
  if (!ended && fs.existsSync(portFile)) return { chrome, gone, profile, portFile };
  log.push(`${ended || `no answer in ${START_TIMEOUT / 1000} seconds`}\n${said.trim()}`);
  chrome.kill("SIGKILL");
  await gone;
  await fs.promises.rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
  return null;
}

export async function open(width, height, scale, mobile = false) {
  const log = [];
  let started = null;
  while (!started && log.length < TRIES) {
    started = await start(log);
    if (!started) console.warn(`Chrome did not start (try ${log.length} of ${TRIES}): ${log.at(-1).split("\n")[0]}`);
  }
  if (!started) {
    throw new Error(`Chrome did not start (on some Linux systems: CHROME_ARGS=--no-sandbox): ${log.at(-1)}`);
  }
  const { chrome, gone, profile, portFile } = started;
  await sleep(200);
  const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((done) => (ws.onopen = done));
  let id = 0;
  const waiting = new Map();
  const listeners = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) waiting.get(m.id)(m);
    else listeners.get(m.method)?.(m.params);
  };
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      waiting.set(++id, (m) => (m.error ? fail(new Error(`${method}: ${m.error.message}`)) : done(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile });
  if (mobile) await send("Emulation.setTouchEmulationEnabled", { enabled: true });
  const run = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  return {
    run,
    send,
    on: (event, listener) => listeners.set(event, listener),
    async go(url, wait = 4000) {
      await send("Page.navigate", { url });
      await sleep(wait);
    },
    async close() {
      // Wait for Chrome to end, not for its answer: it can end before it answers.
      send("Browser.close").catch(() => chrome.kill());
      const late = setTimeout(() => chrome.kill("SIGKILL"), CLOSE_TIMEOUT);
      await gone;
      clearTimeout(late);
      ws.close();
      await fs.promises.rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
    },
  };
}
