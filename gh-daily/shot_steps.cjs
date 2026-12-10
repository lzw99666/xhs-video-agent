// 逐 step 截图，用于目视检查每一帧的排版与动画落点
// 用法: node shot_steps.cjs <baseUrl> <outDir>
const { chromium } = require("D:/workbuddy_project/video/tools/record/node_modules/playwright-core");

const BASE = process.argv[2] || "http://localhost:5174";
const OUT = process.argv[3] || "D:/workbuddy_project/video/gh-skill-daily/steps-preview";
const STORAGE_KEY = "gh-skill-daily-v1";
const LAYOUT = [
  { id: "hook", steps: 2 },
  { id: "mechanism", steps: 4 },
  { id: "demo", steps: 3 },
  { id: "outro", steps: 4 },
];

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1080, height: 1440 },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();

  let n = 0;
  for (let c = 0; c < LAYOUT.length; c++) {
    for (let s = 0; s < LAYOUT[c].steps; s++) {
      await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 30000 });
      await page.evaluate(
        ([k, cc, ss]) =>
          window.localStorage.setItem(
            k,
            JSON.stringify({ chapter: cc, step: ss }),
          ),
        [STORAGE_KEY, c, s],
      );
      await page.reload({ waitUntil: "domcontentloaded" });
      // 等最慢的一条动画（3s 左右）跑完
      await page.waitForTimeout(3400);
      const f = `${OUT}/${String(n).padStart(2, "0")}_${LAYOUT[c].id}_${s + 1}.png`;
      await page.screenshot({ path: f });
      console.log("SHOT", f);
      n++;
    }
  }
  await browser.close();
})().catch((e) => {
  console.error("ERR:", e.message);
  process.exit(1);
});
