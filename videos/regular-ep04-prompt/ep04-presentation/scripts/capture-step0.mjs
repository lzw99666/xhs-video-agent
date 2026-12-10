import { createRequire } from "module";
import path from "node:path";

const require = createRequire(import.meta.url);
const PROJECT_ROOT = path.resolve(process.env.PROJECT_ROOT || process.cwd());
const PORT = process.env.PORT || "5174";
const RAW_DIR = process.env.RAW_DIR || path.join(PROJECT_ROOT, "raw");
const SHOTS = path.join(RAW_DIR, "shots");
const STORAGE_KEY = "presentation-cursor-v6";
const STAGE_W = 1080;
const STAGE_H = 1440;

const pc = require.resolve(process.env.PLAYWRIGHT_CORE);
const { chromium } = require(pc);

const URL = `http://localhost:${PORT}/?auto=1`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME,
  args: ["--force-device-scale-factor=1", "--hide-scrollbars"],
});
const ctx = await browser.newContext({
  viewport: { width: STAGE_W, height: STAGE_H },
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: "load" });

// 干净起步：定点到 hook 第 0 步，reload 让 stepper 从该步挂载
await page.evaluate(
  (k) => localStorage.setItem(k, JSON.stringify({ chapter: 0, step: 0 })),
  STORAGE_KEY,
);
await page.reload({ waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await sleep(1400);

// 隐藏编辑态 UI 与自动播放闸门，呈现纯净内容帧（与成片一致）
await page.addStyleTag({
  content:
    ".pb-hover, .at-hover, .auto-gate { display: none !important; }",
});
await sleep(300);

const out = path.join(SHOTS, "step-0-0.png");
await page.screenshot({ path: out });
console.log("saved", out);

await ctx.close();
await browser.close();
