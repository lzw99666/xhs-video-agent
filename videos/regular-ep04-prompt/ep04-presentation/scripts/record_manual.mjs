/**
 * Manual step-through recorder for ep02.
 * Drives the stepper by clicking the stage (no audio autoplay reliance),
 * screenshots every step, and writes marks.json in the order captured.
 * build_from_shots.py rebuilds audio timing from the real mp3 durations,
 * so marks timestamps here are not load-bearing — only the step order is.
 */
import pw from "file:///D:/workbuddy_project/video/tools/record/node_modules/playwright-core/index.js";
const { chromium } = pw;
import { mkdir } from "node:fs/promises";
import path from "node:path";

const PROJECT_ROOT = path.resolve(process.cwd());
const PORT = process.env.PORT || "5174";
const RAW_DIR = path.join(PROJECT_ROOT, "raw");
const SHOTS = path.join(RAW_DIR, "shots");
const STORAGE_KEY = "presentation-cursor-v5";
const STAGE_W = 1080, STAGE_H = 1440;
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = `http://localhost:${PORT}/`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(`[${new Date().toISOString()}]`, ...a);

await mkdir(SHOTS, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--force-device-scale-factor=1", "--hide-scrollbars"],
});
const context = await browser.newContext({
  viewport: { width: STAGE_W, height: STAGE_H },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
page.on("console", (m) => {
  const t = m.text();
  if (m.type() === "error" && !t.includes("404")) log("PAGE:", t);
});

await page.goto(URL, { waitUntil: "load" });
await page.evaluate((key) => localStorage.setItem(key, JSON.stringify({ chapter: 0, step: 0 })), STORAGE_KEY);
await page.reload({ waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: ".pb-hover, .at-hover { display: none !important; }" });
await sleep(1200);
log("ready");

const marks = [];
let lastId = null;
let stuck = 0;

for (let i = 0; i < 40; i++) {
  const cur = await page.evaluate((k) => {
    const c = JSON.parse(localStorage.getItem(k) || "null");
    return c ? { ch: c.chapter, step: c.step } : null;
  }, STORAGE_KEY);
  if (!cur) { log("no cursor"); break; }
  const id = `${cur.ch}:${cur.step}`;
  if (id === lastId) {
    stuck++;
    if (stuck > 3) { log("stuck at", id, "stop"); break; }
  } else stuck = 0;
  lastId = id;

  await sleep(350); // let entrance animation settle
  await page.screenshot({ path: path.join(SHOTS, `step-${cur.ch}-${cur.step}.png`) });
  marks.push({ id, t: i * 1000 });
  log(`shot ${marks.length}/32  ${id}`);

  const isLast = cur.ch === 7 && cur.step === 3;
  if (isLast) break;

  await page.click(".stage-frame");
  await sleep(950);
}

await browser.close();

const doc = { t0: 0, start: 0, marks, total: marks.length };
const fs = await import("node:fs/promises");
await fs.writeFile(path.join(RAW_DIR, "marks.json"), JSON.stringify(doc, null, 2));
log(`done — ${marks.length} shots, marks.json written`);
