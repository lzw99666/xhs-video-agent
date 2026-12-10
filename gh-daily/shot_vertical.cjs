// 为竖版视频（1080×1440 舞台）截取 GitHub 仓库页
// 视口宽 = 舞台宽 1080，deviceScaleFactor=2 → 输出 2160×2880，在舞台上 2x 超采样
const { chromium } = require("D:/workbuddy_project/video/tools/record/node_modules/playwright-core");

const REPO = process.argv[2] || "obra/superpowers";
const OUT = process.argv[3] || "D:/workbuddy_project/video/gh-daily/shots-vertical";

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 1080, height: 1440 },
    deviceScaleFactor: 2,
    colorScheme: "dark",
    locale: "zh-CN",
  });
  const page = await ctx.newPage();
  // commit = 导航一提交就返回，不等子资源（GitHub 的 CDN/字体偶发挂住会拖死 domcontentloaded）
  await page.goto("https://github.com/" + REPO, {
    waitUntil: "commit",
    timeout: 60000,
  });
  // 等「文件列表」真正渲染出来，这才是我们想要的画面
  await page
    .waitForSelector('[aria-labelledby="files"], #repository-container-header', {
      timeout: 60000,
    })
    .catch(() => console.log("WARN: 关键元素未出现，仍继续截图"));
  await page.waitForTimeout(3000);

  const slug = REPO.replace("/", "__");

  // ① 首屏：仓库头 + 简介 + 文件列表（这就是「项目结构」主视觉）
  await page.screenshot({ path: `${OUT}/${slug}_hero.png` });
  console.log("SHOT hero");

  // ② 文件列表区域单独截（用于「拆解」段高亮目录结构）
  const tree = await page.$('[aria-labelledby="files"]');
  if (tree) {
    await tree.screenshot({ path: `${OUT}/${slug}_tree.png` }).catch(() => {});
    console.log("SHOT tree");
  } else {
    console.log("NO_TREE_ELEMENT");
  }

  // ③ 仓库头（owner/repo + 简介 + star 数），窄条，适合当「亮相」段的标题条
  const head = await page.$("#repository-container-header");
  if (head) {
    await head.screenshot({ path: `${OUT}/${slug}_head.png` }).catch(() => {});
    console.log("SHOT head");
  } else {
    console.log("NO_HEAD_ELEMENT");
  }

  await browser.close();
})().catch((e) => {
  console.error("ERR:", e.message);
  process.exit(1);
});
