/**
 * 竖版单步截图工具（本项目专用）。
 *
 * 用法：
 *   node shot.mjs <chapterIndex> <step,step,...> <outPrefix>
 * 例：
 *   node shot.mjs 1 0,1,2,3,4,5,6,7,8,9 _shots/cue
 *   → _shots/cue-0.png ... _shots/cue-9.png
 *
 * 复用 tools/record 下已装的 playwright-core；写入 localStorage 光标 →
 * reload → 等入场动画播完 → 逐帧截图（录制态构图，1080×1440）。
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const require = createRequire(
  "D:/workbuddy_project/video/tools/record/package.json",
);
const { chromium } = require("playwright-core");

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 5174;
const W = 1080;
const H = 1440;

/* Read the stepper cursor key straight from source so this script never
 * goes stale when chapter structure changes bump STORAGE_KEY. */
const stepperSrc = readFileSync(
  new URL("./presentation/src/hooks/useStepper.ts", import.meta.url),
  "utf8",
);
const KEY =
  (stepperSrc.match(/presentation-cursor-v\d+/) || [])[0] ||
  "presentation-cursor-v1";

const [chapterArg, stepsArg, outPrefix = "_shots/frame"] = process.argv.slice(2);
const chapter = Number(chapterArg);
const steps = String(stepsArg)
  .split(",")
  .map((s) => Number(s.trim()));

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const ctx = await browser.newContext({
  viewport: { width: W, height: H },
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();

mkdirSync(dirname(`${outPrefix}-0.png`), { recursive: true });

for (const step of steps) {
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: "load" });
  await page.evaluate(
    ({ k, c, s }) =>
      localStorage.setItem(k, JSON.stringify({ chapter: c, step: s })),
    { k: KEY, c: chapter, s: step },
  );
  await page.reload({ waitUntil: "load" });
  await page.addStyleTag({
    content: ".pb-hover, .at-hover { display: none !important; }",
  });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 3200)); // 等入场动画播完
  const out = `${outPrefix}-${step}.png`;
  await page.screenshot({ path: out });
  console.log("shot →", out);
}

await browser.close();
