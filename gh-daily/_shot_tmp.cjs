
const { chromium } = require(process.env.PW_PATH);   // .cjs 本身即 CommonJS

(async () => {
  const repo = process.argv[2];
  const scheme = process.argv[3] || "dark";      // dark | light
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1600, height: 900 },
    deviceScaleFactor: 2,
    colorScheme: scheme,
    locale: "zh-CN",
  });
  const page = await ctx.newPage();
  await page.goto("https://github.com/" + repo, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(3500);

  // ① 直接读页面真实配色（视频背景就用这些值，零猜测）
  const theme = await page.evaluate(() => {
    const g = (sel, prop) => {
      const el = document.querySelector(sel);
      return el ? getComputedStyle(el)[prop] : null;
    };
    const body = getComputedStyle(document.body);
    const header = document.querySelector("header");
    return {
      body_bg: body.backgroundColor,
      body_fg: body.color,
      body_font: body.fontFamily,
      header_bg: header ? getComputedStyle(header).backgroundColor : null,
      link_color: g("a.Link--primary, a[data-testid='link'], a", "color"),
      border: g(".Box, .border", "borderColor"),
      card_bg: g(".Box-row, .Box", "backgroundColor"),
      muted: g(".color-fg-muted", "color"),
    };
  });
  console.log("THEME:" + JSON.stringify(theme));

  // ② 首屏截图（含仓库头 + 简介 + 文件列表 = 项目结构）
  const h = await page.evaluate(() => document.body.scrollHeight);
  console.log("PAGE_HEIGHT:" + h);
  const f1 = process.env.OUT_DIR + "/" + repo.replace("/", "__") + "_" + scheme + "_top.png";
  await page.screenshot({ path: f1 });
  console.log("SHOT:" + f1);

  // ③ 项目结构区域（文件列表 / 目录树）单独截
  const box = await page.$('[aria-labelledby="files"], .react-directory-tree, [data-testid="tree-view-item"]');
  const f2 = process.env.OUT_DIR + "/" + repo.replace("/", "__") + "_" + scheme + "_tree.png";
  if (box) {
    await box.screenshot({ path: f2 }).catch(()=>{});
    console.log("SHOT:" + f2);
  } else {
    console.log("NO_TREE_ELEMENT");
  }

  await browser.close();
})().catch(e => { console.error("ERR:", e.message); process.exit(1); });
