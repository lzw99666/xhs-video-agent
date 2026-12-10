// 本项目专用的 github.com 截图工具（不改动 gh-daily/shot.py —— 那个脚本里的 NODE 路径已失效）
// 用法: node shots.mjs <mode> [arg]
//   repo                仓库首页
//   tree <path>         目录页（如 skills）
//   blob <path> <sel>   文件页 + 可选：滚动到 selector 并裁剪该区块
// 依赖: tools/record 的共享 playwright-core（固定路径，见 memory）
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const PW = "D:/workbuddy_project/video/tools/record/node_modules/playwright-core";
const { chromium } = require(PW);

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "assets");
const REPO = "AgriciDaniel/claude-seo";

const [mode, a1, a2] = process.argv.slice(2);

const browser = await chromium.launch({ channel: "chrome", headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1600, height: 1100 },
  deviceScaleFactor: 2,
  colorScheme: "dark",
  locale: "zh-CN",
});
const page = await ctx.newPage();

async function grab(url, file, clipSel) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(3500);
  if (clipSel) {
    const el = await page.$(clipSel);
    if (!el) {
      console.log("NO_ELEMENT", clipSel);
      await browser.close();
      process.exit(2);
    }
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await el.screenshot({ path: file });
  } else {
    await page.screenshot({ path: file });
  }
  console.log("SHOT:" + file);
}

try {
  if (mode === "repo") {
    await grab(`https://github.com/${REPO}`, path.join(OUT, "repo-page.png"));
  } else if (mode === "tree") {
    await grab(`https://github.com/${REPO}/tree/main/${a1}`, path.join(OUT, `tree-${a1}.png`));
  } else if (mode === "blob") {
    await grab(
      `https://github.com/${REPO}/blob/main/${a1}`,
      path.join(OUT, `blob-${a1.replace(/\//g, "-")}.png`),
      a2
    );
  } else if (mode === "section") {
    // 按标题文本滚到 README 的某一节并截图（标题在图里时用 alt 文本匹配）
    const [filePath, head] = [a1, a2];
    await page.goto(`https://github.com/${REPO}/blob/main/${filePath}`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.waitForTimeout(3500);
    const ok = await page.evaluate((t) => {
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      const hs = Array.from(document.querySelectorAll("h1,h2,h3"));
      const h = hs.find((n) => n.textContent.trim() === t);
      if (!h) return false;
      const r = h.getBoundingClientRect();
      window.scrollBy({ top: r.top - 150, behavior: "instant" });
      return true;
    }, head);
    if (!ok) {
      console.log("SECTION_NOT_FOUND", head);
      await browser.close();
      process.exit(2);
    }
    await page.waitForTimeout(900);
    const name = `section-${head.replace(/[^A-Za-z0-9]/g, "").slice(0, 16)}.png`;
    await page.screenshot({ path: path.join(OUT, name) });
    console.log("SHOT:" + path.join(OUT, name));
  } else if (mode === "details") {
    // GitHub README 里的 <details> 默认折叠 → 先展开，再按文本定位截图
    const [filePath, needle] = [a1, a2];
    await page.goto(`https://github.com/${REPO}/blob/main/${filePath}`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.waitForTimeout(3500);
    const ok = await page.evaluate((t) => {
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      const nodes = Array.from(document.querySelectorAll("pre, table"));
      const el = nodes.find((n) => n.textContent && n.textContent.includes(t));
      if (!el) return false;
      const r = el.getBoundingClientRect();
      window.scrollBy({ top: r.top - window.innerHeight * 0.18, behavior: "instant" });
      return true;
    }, needle);
    if (!ok) {
      console.log("NOT_FOUND", needle);
      await browser.close();
      process.exit(2);
    }
    await page.waitForTimeout(700);
    const name = `find-${needle.replace(/[^A-Za-z0-9]/g, "").slice(0, 18)}.png`;
    await page.screenshot({ path: path.join(OUT, name) });
    console.log("SHOT:" + path.join(OUT, name));
  } else if (mode === "find") {
    // 在 blob 页里按文本定位并截取该区块（如 README 的「See a real report」样例）
    const [filePath, needle] = [a1, a2];
    await page.goto(`https://github.com/${REPO}/blob/main/${filePath}`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await page.waitForTimeout(3500);
    const found = await page.evaluate((t) => {
      const nodes = Array.from(document.querySelectorAll("pre, table"));
      const el = nodes.find((n) => n.textContent && n.textContent.includes(t));
      if (!el) return false;
      el.scrollIntoView({ block: "center" });
      return true;
    }, needle);
    if (!found) {
      console.log("NOT_FOUND", needle);
      await browser.close();
      process.exit(2);
    }
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT, `find-${needle.replace(/[^A-Za-z0-9]/g, "").slice(0, 18)}.png`) });
    console.log("SHOT:" + path.join(OUT, `find-${needle.replace(/[^A-Za-z0-9]/g, "").slice(0, 18)}.png`));
  } else {
    console.log("unknown mode");
    process.exit(2);
  }
} finally {
  await browser.close();
}
