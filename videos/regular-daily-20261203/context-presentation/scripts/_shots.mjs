/**
 * 本片专用：手动逐步定格截图（规避 record.mjs 首拍瞬跳 + 长步骤 idle 提前收工）。
 * 输出 raw/shots/step-<chapter>-<step>.png 与 raw/marks.json（id 与 beats.json 一致）。
 */
import { createRequire } from "module";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const PORT = process.env.PORT || "5175";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const pc = process.env.PLAYWRIGHT_CORE
  ? require.resolve(process.env.PLAYWRIGHT_CORE)
  : require.resolve("playwright-core", { paths: [ROOT] });
const { chromium } = require(pc);

const CHAPTERS = [
  { id: "hook", steps: 2 },
  { id: "experiment", steps: 2 },
  { id: "mechanism", steps: 3 },
  { id: "capacity", steps: 2 },
  { id: "action", steps: 4 },
];

const RAW = path.join(ROOT, "raw");
const SHOTS = path.join(RAW, "shots");
await mkdir(SHOTS, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1080, height: 1440 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const KEY = "presentation-cursor-v4";

await page.goto(`http://localhost:${PORT}/`, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: ".pb-hover, .at-hover { display: none !important; }" });

const marks = [];
let t = 0;
const beats = JSON.parse(await readFile(path.join(ROOT, "..", "beats.json"), "utf-8"));
const durMap = new Map(beats.map((s) => [s.step_id, s]));
for (const ch of CHAPTERS) {
  for (let i = 0; i < ch.steps; i++) {
    const key = { chapter: CHAPTERS.findIndex((c) => c.id === ch.id), step: i };
    await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, key]);
    await page.reload({ waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(700);
    const id = `${ch.id}:${i + 1}`;
    await page.screenshot({ path: path.join(SHOTS, `step-${ch.id}-${i + 1}.png`) });
    const seg = durMap.get(id);
    const dur = seg ? Number(seg.dur_ms || 0) / 1000 : 0;
    marks.push({ id, t, dur: dur || 4 });
    const stepDur = dur > 0 ? dur : 4;
    t += (stepDur + 0.2) * 1000;
    console.log("shot", id);
  }
}
await writeFile(path.join(RAW, "marks.json"), JSON.stringify({ t0: 0, start: 0, marks, total: t }, null, 2), "utf-8");
await context.close();
await browser.close();
console.log("done", marks.length, "shots, total", t / 1000);
