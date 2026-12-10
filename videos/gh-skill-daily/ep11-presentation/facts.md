# facts.md · Skill 日报 第 11 期（lackeyjb/playwright-skill）

> 调研日 2026-12-08。所有数字均当日实拉/实截，逐条标源。gh-daily 线按规程豁免「调研卡」硬约束，本期仍做了多源交叉（≥2 个独立来源、其中 ≥1 个公网官方文档），理由见第六节。

## 一、信源清单

| # | 来源 | 类型 | 采集 | 用于 |
|---|---|---|---|---|
| S1 | `github.com/lackeyjb/playwright-skill` 仓库页 + `README.md` 全文（9,407 字符） | 一手（项目自述） | 2026-12-08 22:1x | 定位、安装、与微软官方两个项目的分工、默认配置 |
| S2 | 同仓库 `skills/playwright-skill/SKILL.md` 全文（215 行 / 163 loc / 7.56 KB，页面读数） | 一手（技能本体） | 2026-12-08 22:1x | 工作流 6 步、定位器优先级、常用任务、配置项 |
| S3 | 同仓库 `skills/playwright-skill/run.js` 全文（96 行 / 88 loc / 3.6 KB） + `lib/helpers.js`（6 个导出函数） | 一手（执行器源码） | 2026-12-08 22:1x | 「依赖从技能目录解析」「-e 内联执行」「扫 10 个端口」的机制层证据 |
| S4 | Playwright 官方文档《Best Practices》（`playwright.dev/docs/best-practices`） | 公网官方 | 2026-12-08 检索 | 原文「Test user-visible behavior」「prioritizing user-facing attributes and explicit contracts」+ 动作前自动做 actionability 检查（可见 / 可用） |
| S5 | Playwright 官方文档《Locators》（`playwright.dev/docs/locators`） | 公网官方 | 2026-12-08 检索 | 「recommended built-in locators」清单：按角色 / 文本 / 标签 / 输入框提示语 / alt / title / test-id 共 7 个（`getByRole` `getByText` `getByLabel` …） |
| S6 | Agent Skills 规范（`agentskills.io/specification`） | 公网官方（开放规范） | 2026-12-08 检索 | 渐进披露三层（metadata ≈100 tokens / 指令 <5000 tokens / 资源按需）、「Keep your main SKILL.md under 500 lines」、frontmatter 字段表 |
| S7 | 仓库页实截（`assets/repo-hero.png`）：3.4k stars / 265 forks / 26 commits / 9 releases / v5.0.0 / MIT / 100% JavaScript | 一手（页面读数） | 2026-12-08 实截 | 拍 6 的展示数字 |

## 二、关键数据（带出处）

| 数据 | 值 | 出处 |
|---|---|---|
| star / fork | **3,354** / 265（12-06 基线 3,344，日增 +10） | `gh-daily/history/2026-12-08.json`（API 实拉） |
| 页面读数 | 3.4k stars / 265 forks / 26 commits / 9 releases / 2 branches / 9 tags | S7 实截 |
| 许可 / 语言 | MIT / JavaScript（100%） | S1、S7 |
| 创建 / 最后 push | 2025-10-19 / 2026-12-01 | `api.github.com/repos/...` 实拉 |
| 版本 | `metadata.version: 5.0.0`（SKILL.md frontmatter）；最新 release v5.0.0 | S2、S7 |
| 仓库规模 | **33 项**（`recursive=1` 未截断）：`.github` 9 / `skills/` 9 / `tests` 7 / `.claude-plugin` 3 / 顶层文件 5 | `cache/ghq/ep11/tree.json` |
| 技能本体 4 个文件 | `SKILL.md` 215 行 · `run.js` 96 行 · `API_REFERENCE.md` 16.5 KB · `lib/helpers.js` 6 个导出函数 | S2、S3（页面行数读数 / 源码） |
| 安装 | `npx skills add lackeyjb/playwright-skill --skill playwright-skill --global --yes` → 技能目录 `npm run setup` | S1 |
| 运行前提 | Node.js 20+ / npm / 首次联网装 Playwright + Chromium | S2 frontmatter `compatibility` |
| 授权工具面 | `allowed-tools: Bash(node:*) Bash(npm:*) Read Write` | S2 frontmatter |
| 执行器机制 | 子进程环境注入 `NODE_PATH = <技能目录>/node_modules`；保留调用方 `cwd`；`-e` 内联执行；`PW_SCRIPT_DIR` 存脚本（同名加时间戳） | S3 `run.js` 36–96 行 |
| 端口探测 | 默认扫 `3000 3001 3002 5173 8080 8000 4200 5000 9000 1234` 共 **10 个**，HEAD 请求超时 **500ms**，返回 `http://localhost:<port>` 列表 | S3 `helpers.js` 90–106 行 |
| 6 个 helper | `detectDevServers` / `getExtraHeadersFromEnv` / `launchBrowser` / `createContext` / `handleCookieBanner` / `takeScreenshot` | S3 `helpers.js` 108–115 行 |
| 默认行为 | 浏览器**可见**（`headless:false`）；`SLOW_MO` 默认 0；截图落 OS 临时目录（可用 `PW_ARTIFACT_DIR` 改） | S1 Configuration、S3 |
| 定位器优先级（技能内） | `getByRole` → `getByLabel` → `getByText` → `getByTestId` | S2「Current Playwright patterns」 |
| 官方立场（对照面） | 测「用户看得见的行为」，优先 user-facing 属性与显式契约；动作前自动做可见 / 可用检查，别写死等待 | S4 |
| 官方定位器清单（对照面） | `getByRole` 等 7 个内置定位器，按角色 / 文本 / 标签 / 占位符 / alt / title / test-id | S5 |
| 规范上限（对照面） | 主 `SKILL.md` 建议 **< 500 行**；元数据 ≈100 tokens；指令 <5000 tokens；资源按需加载 | S6 |
| 与官方的分工（自述） | 本项目是 **code-first**（要留下可复跑脚本时用）；只做交互浏览用微软 `@playwright/cli`；工具式控制用 `playwright-mcp` | S1「Why this skill?」 |

## 三、抽象概念 → 视觉比喻映射

| 概念 | 比喻 | 画法 |
|---|---|---|
| AI 没有手 | 会写菜谱、不会下厨 | 一张写满步骤的纸 + 悬空的鼠标指针 |
| 执行器 `run.js` | 灶台（把菜谱变成菜） | 一个盒子，脚本从上面进去、浏览器窗口从下面出来 |
| 依赖解析 | 工具都放在自己家的抽屉里，不指望别人家 | 一个抽屉柜，`node_modules` 标签，脚本伸手取 |
| 定位器 | 按「人看得见的东西」找门 | 地图上不标经纬度，标「红招牌、门口有棵树」 |
| 自动等待 | 电梯门自己等人 | 门开合动画 + 秒表不走 |
| 端口探测 | 挨个敲门问「有人吗」 | 十扇门排一行，逐扇亮 |
| 渐进披露 | 平时只带口袋书，查细节才翻大部头 | 小册子 + 抽屉里的大书 |
| 可见浏览器 | 玻璃厨房 | 半透明窗口，里面在动 |

## 四、教学设计

**教学目标（看完能做什么）**
看完能说清三件事：① 这个技能解决的是「AI 会写代码但跑不起来」的那一段；② 它靠三条规矩把脚本跑通（按人看得见的东西找元素 / 先探本机在跑什么 / 统一执行器）；③ 什么活该交给它、什么活用微软官方那个更省。当晚能照着两条命令装一次，并对一个页面说「帮我点一遍」。

**观众前置假设**
用过 Claude Code / Cursor 之类能写代码的 AI；知道终端里 `npm` 是什么；**不要求会写 Playwright**，片子里不出现 API 细节（`getByRole` 这类名字只在拍 9 出现一次，并紧跟中文解释「按角色和标签找」）；不需要已经装 Node。

**每个例子的完整上下文**
核心例子只有一个：**一个表单页**。为什么是它：填表是「必须真的点」的最小单元——看得懂、有结果（提交成功 / 截图），而且没有账号与数据依赖。为什么是"你每天手动点的那一页"而不是某个具体网站：本号不站外导流，也不伪造第三方界面；画面用示意窗口（无任何真实站点元素），拍 14 把动作交回观众自己手上的那一页。第二个例子是**端口**：为什么举它——新手最容易卡在"我知道服务在跑，但不知道地址填什么"，而这个技能默认扫 10 个端口、每个等 500ms，正好是一句能记住的数字。第三个对照是**微软官方两个项目**：用来回答"那我为什么不直接用官方的"，避免片子变成单向安利。

**体验翻译（数字变化意味着什么感受）**
33 个文件听起来小，但它对应的是"你只需要看四个东西"；215 行的 SKILL.md 听起来多，但规范建议上限是 500 行——它在"够用"的一侧，同时把 16.5 KB 的接口手册挪到按需加载，等于"平时只带口袋书"。10 个端口、500 毫秒翻译成感受：你还没想好地址怎么填，它已经敲完十扇门了。

**结尾落点（可执行建议 + 钩子回收句）**
今天一件事：把每天手动点的那一页交给它，说一句「帮我点一遍，截图给我」。回收拍 1 那个自己动起来的浏览器——那不是录屏，是你明天的工作台。

**论证链·叙事弧（一句话锁死全片顺序）**
它凭什么能动（AI 会写不会跑）→ 它拿什么动（一个说明 + 一个执行器）→ 装了多大（33 个文件里只有 4 个干活）→ 它怎么找得准（按人看得见的东西找）→ 它怎么跑得起来（探端口 / 统一入口 / 你看着它点）→ 那该不该用它（要留脚本才用它）→ 给你的动作（把那一页交出去）。

每章承接上一章的问题（与 outline 一致）：
- hook → what：浏览器自己动起来了 → 凭什么能动。
- what → install：缺的是"能跑"这一层 → 那先装上。
- install → tree：装完了 → 这 33 个文件里谁在干活。
- tree → skill1：四个文件里最关键是那份说明 → 它到底规定了什么。
- skill1 → skill23：找得准还不够 → 还得跑得起来、看得见。
- skill23 → for-you：能跑能看了 → 你该不该用它。
- for-you → verdict：该不该 → 一句结论 + 今晚的动作。

## 五、实证清单

本期口播**不含任何第一人称经历表述**（不写「我装过 / 我跑过 / 我实测 / 我踩过坑」）。所有机制描述来自 S2 / S3 源码与 S4–S6 公网官方文档；所有数字来自 S7 页面实截与 API 实拉。画面中出现的浏览器窗口为**自制示意**（不含任何真实站点元素），拍 6 / 7 / 9 使用的四张图均为 2026-12-08 现场实截，逐张登记在 `outline.md` 素材表。

## 六、为什么还做多源交叉（gh-daily 线本来豁免）

只读 SKILL.md 会把「按人看得见的东西找元素」讲成作者的个人偏好。本期拆成三层：规范层（S6：技能应当渐进披露、主文件控制在 500 行内）、官方层（S4 / S5：Playwright 自己就建议按 user-facing 属性找、按角色 / 标签定位）、实现层（S3：`detectDevServers` 扫 10 个端口、`run.js` 注入 `NODE_PATH`）。三层里只有一层来自项目自己——这恰好解释了它为什么不是"又一个 Playwright 包装"：它把官方的最佳实践写成了**给 agent 读的硬规矩**，并补上了官方没管的"脚本怎么在你的机器上跑起来"。
