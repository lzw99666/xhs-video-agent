/**
 * 本片专用：逐步定格截图（自带 vite 启动，规避 record.mjs 首拍瞬跳 + idle 提前收工）。
 * 输出 raw/shots/step-<chapter>-<step>.png 与 raw/marks.json（id 与 beats.json 一致）。
 */
import { createRequire } from "module";
import { spawn, execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const PORT = process.env.PORT || "5175";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const FFPROBE =
  process.env.FFPROBE ||
  "C:/Users/lzw/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffprobe.exe";
const pc = require.resolve("playwright-core", { paths: ["D:/workbuddy_project/video/tools/record/node_modules"] });
const { chromium } = require(pc);

const CHAPTERS = [
  { id: "hook", steps: 2 },
  { id: "mechanism", steps: 3 },
  { id: "myth", steps: 2 },
  { id: "action", steps: 4 },
  { id: "close", steps: 1 },
];

const RAW = path.join(ROOT, "raw");
const SHOTS = path.join(RAW, "shots");
await mkdir(SHOTS, { recursive: true });

const server = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "--port", PORT, "--strictPort"], {
  cwd: ROOT,
  stdio: "ignore",
});

async function waitServer() {
  for (let i = 0; i < 120; i++) {
    try {
      const r = await fetch(`http://localhost:${PORT}/`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("vite 未就绪");
}
await waitServer();

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1080, height: 1440 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const KEY = "presentation-cursor-v5";

await page.goto(`http://localhost:${PORT}/`, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: ".pb-hover, .at-hover, .asg { display: none !important; }" });

const GAP = Number(process.env.GAP || "1.0");
const marks = [];
let t = 0;
for (const ch of CHAPTERS) {
  for (let i = 0; i < ch.steps; i++) {
    const key = { chapter: CHAPTERS.findIndex((c) => c.id === ch.id), step: i };
    await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, key]);
    await page.reload({ waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(700);
    const id = `${ch.id}:${i + 1}`;
    await page.screenshot({ path: path.join(SHOTS, `step-${ch.id}-${i + 1}.png`) });
    const mp3 = path.join(ROOT, "public", "audio", ch.id, `${i + 1}.mp3`);
    const dur = Number(
      execFileSync(FFPROBE, ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp3], {
        encoding: "utf8",
      }).trim()
    );
    marks.push({ id, t, dur });
    t += (dur + GAP) * 1000;
    console.log("shot", id, dur.toFixed(2) + "s");
  }
}
await writeFile(path.join(RAW, "marks.json"), JSON.stringify({ t0: 0, start: 0, marks, total: t }, null, 2), "utf-8");
await context.close();
await browser.close();
server.kill();
console.log("done", marks.length, "shots, total", (t / 1000).toFixed(1) + "s");
