/**
 * _shots.mjs —— 本项目专用的「逐步定格截图」器（不改 record.mjs，规避自动模式首拍跳过）
 *
 * 做法：起一个本地静态服务器托管 dist/，Playwright 打开页面后，
 *      对第 i 步写入 localStorage 游标并 reload → 渲染终态 → 截图。
 *      每步都是独立渲染，绝不依赖自动播放的时序。
 *
 * 产出：
 *   raw/shots/step-<chapter>-<n>.png
 *   raw/marks.json  { t0, start, marks:[{id,t}], total }  ← t 取自 beats.json 的 start_ms
 */
import http from "node:http";
import { createRequire } from "node:module";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const RAW = path.join(ROOT, "raw");
const SHOTS = path.join(RAW, "shots");
const PORT = Number(process.env.PORT || 5199);

const PW = "D:/workbuddy_project/video/tools/record/node_modules/playwright-core";
const { chromium } = require(PW);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".mp3": "audio/mpeg",
  ".svg": "image/svg+xml",
};

// ── 读取章节与步数（registry + audio-segments 为准）────────────────────────
const segments = JSON.parse(await readFile(path.join(ROOT, "audio-segments.json"), "utf8"));
const beats = JSON.parse(await readFile(path.join(ROOT, "..", "beats.json"), "utf8"));
const chapterOrder = [];
for (const s of segments) if (!chapterOrder.includes(s.chapter)) chapterOrder.push(s.chapter);

const STORAGE_KEY = (() => {
  const txt = require("fs").readFileSync(path.join(ROOT, "src/hooks/useStepper.ts"), "utf8");
  return txt.match(/STORAGE_KEY\s*=\s*["']([^"']+)["']/)?.[1] ?? "presentation-cursor-v6";
})();

// ── 静态服务器 ────────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent((req.url || "/").split("?")[0]);
  const rel = url === "/" ? "index.html" : url.replace(/^\/+/, "");
  const file = path.join(DIST, rel);
  try {
    const buf = await readFile(file);
    res.writeHead(200, { "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(buf);
  } catch {
    res.writeHead(404).end("not found");
  }
});
await new Promise((r) => server.listen(PORT, r));

await mkdir(SHOTS, { recursive: true });

const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--autoplay-policy=no-user-gesture-required", "--hide-scrollbars", "--force-device-scale-factor=1"],
});
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1440 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.on("pageerror", (e) => console.log("PAGEERROR:", e.message));

const shots = [];
for (let ci = 0; ci < chapterOrder.length; ci++) {
  const chapter = chapterOrder[ci];
  const steps = segments.filter((s) => s.chapter === chapter).length;
  for (let si = 0; si < steps; si++) {
    await page.goto(`http://localhost:${PORT}/`, { waitUntil: "load" });
    await page.evaluate(
      ({ key, c, s }) => localStorage.setItem(key, JSON.stringify({ chapter: c, step: s })),
      { key: STORAGE_KEY, c: ci, s: si },
    );
    await page.goto(`http://localhost:${PORT}/?auto=0`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(650);
    // 成片不要出现编辑态 UI
    await page.addStyleTag({ content: ".pb-hover, .at-hover, .pb, .at { display: none !important; }" });
    const file = path.join(SHOTS, `step-${chapter}-${si + 1}.png`);
    await page.screenshot({ path: file });
    shots.push(file);
    console.log("SHOT", chapter, si + 1);
  }
}

// ── marks.json（时间轴取 beats.json 实测排布）─────────────────────────────
const marks = beats
  .filter((b) => chapterOrder.includes(b.chapter))
  .map((b) => ({ id: b.step_id, t: b.start_ms }));
const total = beats.reduce((a, b) => a + b.dur_ms + 200, 0);
await writeFile(
  path.join(RAW, "marks.json"),
  JSON.stringify({ t0: 0, start: 0, marks, total }, null, 1),
  "utf8",
);

await browser.close();
server.close();
console.log(`✓ ${shots.length} 张截图 → ${SHOTS}`);
console.log(`✓ marks.json ${marks.length} 拍 / total ${total}ms`);
