// 临时截图器（ep11 用一次即删）：1080 宽竖版，截指定 github 页面
const { chromium } = require("D:/workbuddy_project/video/tools/record/node_modules/playwright-core");

const URL_ = process.argv[2];
const OUT = process.argv[3];

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1080, height: 1440 },
    deviceScaleFactor: 2,
    colorScheme: "dark",
    locale: "zh-CN",
  });
  const page = await ctx.newPage();
  let ok = false;
  for (let i = 0; i < 4 && !ok; i++) {
    try {
      await page.goto(URL_, { waitUntil: "commit", timeout: 60000 });
      ok = true;
    } catch (e) {
      console.log("RETRY", i + 1, String(e.message).split("\n")[0]);
      await page.waitForTimeout(2500);
    }
  }
  if (!ok) {
    console.log("GIVE_UP");
    await browser.close();
    process.exit(2);
  }
  await page.waitForTimeout(5000);
  await page.screenshot({ path: OUT });
  console.log("SHOT", OUT);
  await browser.close();
})();
