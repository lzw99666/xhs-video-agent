# outline.md · 分镜大纲（gh-skill-daily/ep06 · 8 章 14 步 · 140–170s 档）

> 竖版 1080×1440（`--ratio=3:4`），主题 `github-dark`（底 `#0d1117` / 字 `#f0f6fc` / 描边 `#3d444d` / 卡 `#010409` / 次文字 `#9198a1` / 链接蓝 `#2f81f7` / 橙 `#f0883e`）。
> 结构：**hook 2 → what 2 → install 1 → 项目结构树 2 → 技能① 2 → 技能②③ 2 → for-you 1 → verdict 2**（14 拍 == `script.md` 拍数 == `narrations.ts` 总长）。
> 版式统一 `.stage-3band`：`band-top` 钩子行 / `band-main` 主视觉 ≥55% / `band-foot` 注释行（带信源标注）。
> **首帧即封面**：拍 1 自带期号「SKILL 日报 · 第 6 期」+ 大标题「AI 做完的页面 / 搜不到」+ 浏览器窗 + 放大镜「0 条」。
> 转场：同章内「同窗口内容重绘」（110ms 终态）；跨章「整体上移 20px + 淡入」。
> `beats.json` 为排布计划版（估时）；出片后以 `raw\marks.json` 为准。

## 素材（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` → `src/assets/repo.png` | `github.com/AgriciDaniel/claude-seo` 深色仓库页，Playwright 实截 3200×2200，**已裁掉右侧 About 栏（内含第三方付费社群外链）**，保留仓库头 + Star 33.7k / Fork 4.1k / MIT + 顶层目录 | 2026-12-01 | 2 |
| `assets/tree-skills.png` → `src/assets/skills-dir.png` | `github.com/.../tree/main/skills` 实截（29 个 `seo-*` 技能目录同屏） | 2026-12-01 | 7 |
| `assets/tree-agents.png` → `src/assets/agents-dir.png` | `github.com/.../tree/main/agents` 实截（20 个 `seo-*.md` 专家文件） | 2026-12-01 | 8 |
| `assets/schema-report.png` → `src/assets/schema-report.png` | `github.com/.../blob/main/README.md` 展开 `<details>` 后实截「See a real report」段（JSON-LD 3 块 / Critical 2 / Warnings 5 / Passed 18 / B+ / founder 硬伤） | 2026-12-01 | 10 |
| `assets/results.png` → `src/assets/results.png` | 同一 README「Real results」段实截的官方 Search Console + PageSpeed 面板（10.8K 点击 / 324K 曝光 / 3.3% / 21.4 / 移动 99·93·100·100），**上方带站点域名的说明句已裁掉** | 2026-12-01 | 11 |

**降级**：无。5 张全是真实 github.com 页面截图（其中 4 张为仓库页面族），未用 OG 封面兜底，未伪造界面。
**口径**：`10.8K 点击 / 324K 曝光 / 99 分` 与 `B+ 报告样例` 均为**仓库自述**（作者自家站点），注释行必须写明「仓库自述」「单站点 · 无对照组」，不得表述为第三方基准或因果结论。

## 01 · 挑错（hook）｜2 步

**叙事衔接**：不铺背景。第一帧就是"页面做得挺好、但搜不到"的那一屏；第 2 拍报仓库与数字，并把"你的页面也一样"说出口（回答"跟我有什么关系"）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「SKILL 日报 · 第 6 期」；中部大字「AI 做完的页面／搜不到」+ 浏览器窗（地址栏 `your-site.com`）+ 右侧放大镜「0 条」；底部「上线三周 · 后台零点击」 | `BrowserWindow` + `Magnifier` | 浏览器窗先落位，放大镜自右弹入，大字最后压入 | 「搜不到」三个字 | 1.5s |
| 2 | 顶部「叫 claude-seo · 29 项检查」；左侧真实仓库页截图；右侧四行数据（33,743★ / 18 天 +4,846 / 29 skills / 20 agents）；底部「github.com 仓库页 · 2026-12-01 实截」 | 真实图 `repo.png` + `g-data` 数据行 | 截图自左滑入，四行数据自上而下逐行落位 | `33,743` 那一行 | 1.5s |

## 02 · 为什么搜不到（what）｜2 步

**叙事衔接**：先给机制（一个页面两个读者），再给后果（AI 只交左半份）——为后面"它补的就是右半份"立靶。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 3 | 顶部「一个页面，两个读者」；左栏「人看到的」（标题／按钮／图片），右栏「机器读到的」三段真实 JSON-LD 片段；底部「结构化数据：Google 官方定义 + JSON-LD」 | `ListStack` + `g-codepill` ×3 | 左栏先亮，右栏代码行逐行打印 | 右栏 `"founder"` 那行 | 1.5s |
| 4 | 顶部「AI 只交了左半份」；左侧终端窗（帮做一个落地页 → HTML+CSS → 手机上也好看了 → 然后呢？），右侧三张红框卡（结构化数据／站点地图／正式地址）；底部「不是你内容差」 | `Terminal` + `g-negs` 三卡 | 终端逐行打印，三张红卡随后压入 | 终端最后一行「然后呢？」 | 1.5s |

## 03 · 怎么装（install）｜1 步

**叙事衔接**：从"缺右半份"转到"那你今晚怎么装上它"——三条命令，一条坑（setup 会自建环境，别以为装坏了系统）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 5 | 顶部「三条命令 · 装完先别急着跑」；中部终端窗六行（marketplace add / ✓ / plugin install / ✓ 29 skills, 20 agents / seo setup / ✓ python + chromium）；底部 chip 三枚；注「/seo doctor 能查」 | `Terminal` + `g-chips` | 终端逐行打印，chip 最后弹入 | 第 4 行「29 skills, 20 agents」 | 1.5s |

## 04 · 项目结构树★（tree）｜2 步

**叙事衔接**：装完先别跑——先看仓库重心。两拍从「633 个文件里挑三个目录」收到「29 个目录就是 29 项检查」。

**信息池**：顶层 12 项 `.claude-plugin` `.github` `agents` `assets` `data` `docs` `extensions` `hooks` `schema` `scripts` `skills` `tests`（`top_paths` 实测 633 个文件）；`skills/` 174 个文件 / 29 个 `seo-*` 目录；`agents/` 20 个 `.md`；`tests/` 206 个文件。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 6 | 顶部「633 个文件 · 有用的 3 个目录」；左侧 `FolderTree` 12 行（`skills` 高亮），右侧三枚图例（skills/174 检查清单 · agents/20 二十个专家 · tests/206 二百零六份测试）；底部「其余是扩展、脚本、文档」 | `FolderTree`(12) + `g-legend` | 12 行自上而下逐行落位，图例随后亮起 | `skills` 行 | 1.5s |
| 7 | 顶部「29 个目录 = 29 项检查」；中部真实 `skills/` 目录页截图（`seo-agentic` … `seo-technical` 同屏）；下方五枚技能 chip；底部「一项检查一个文件夹」 | 真实图 `skills-dir.png` + `g-chips` | 截图自下浮入，chip 依次弹入 | 截图里 `seo-schema` / `seo-sitemap` 两行 | 1.5s |

## 05 · 技能①：跑一次审计（skill1）｜2 步

**叙事衔接**：清单有了，问"怎么跑"——先判站类型，再并行派 agent；把"派出去"和"交回来"分成两拍。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 8 | 顶部「/seo audit 加一个网址 · audit 就是体检」；左侧 `PipelineFlow` 三步（先判断站类型 / 派 18 个 agent / 交修复单，第 2 步亮），右侧真实 `agents/` 目录截图 + 四枚站型 chip（卖订阅的 / 本地店 / 电商 / 出版站）；底部「先判站类型再选检查项」 | `PipelineFlow`(3) + 真实图 `agents-dir.png` | 三步自上而下点亮，截图自右滑入 | 第二步「派 18 个 agent」 | 1.5s |
| 9 | 顶部「交的是修复单，不是警告墙」；中部 `ListStack` 三行（依据 / 依赖 → 优先级 / 验证），下方两枚 chip（排序过 / Markdown·PDF·JSON）；底部「不用回来问第二遍」 | `ListStack`(3) + `g-chips` | 三行逐行落位，chip 随后 | 第三行「验证」 | 1.5s |

## 06 · 技能②③：报告与成绩（skill23）｜2 步

**叙事衔接**：跑完给我什么？先给一份真实报告的样子（硬伤具体到字段），再给它的自述成绩——顺序是先"能看见的东西"再"数字"。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 10 | 顶部「一份结构化数据报告的开头」；中部真实 README 截图（报告样例的表格 + Critical Issue 段）；下方四枚 chip（JSON-LD 3 块 / 硬伤 2 / 通过 18 / B+）；底部「仓库自述 · 硬伤定位到字段」 | 真实图 `schema-report.png` + `g-chips` | 截图落位，chip 依次弹入 | 截图里 `Overall Grade B+` 与 founder 那句 | 1.5s |
| 11 | 顶部「它自己公布的成绩」；中部真实 Search Console + PageSpeed 面板截图；下方三根数据条（点击 10.8K / 曝光 324K / 速度 99，中柱亮）；底部「仓库自述 · 单站点 · 无对照组」 | 真实图 `results.png` + `BarChart`(3) | 截图落位，三根条依次生长 | 中间那根 324K | 1.5s |

## 07 · 谁该装（foryou）｜1 步

**叙事衔接**：数字讲完先拆一个误解——分数与成绩都不决定你要不要装，判据只有"你有没有一个希望被搜到的页面"。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 12 | 顶部「先分清你手上有没有一个站」；上部 `CardGrid` 三张（自己做的站 / 接单做的站 / 公司没人管的站）；下部两栏（左绿勾：该装三条；右灰叉：别装三条）；底部「判据只有一条」 | `CardGrid`(3) + `g-two` 双栏 | 三卡依次落位，左栏先亮，右栏随后 | 右栏第二项「内部工具」 | 1.5s |

## 08 · 收口（verdict）｜2 步

**叙事衔接**：回到拍 1 那一屏，把结论压成一句能带走的话 + 今晚的三件事，最后一拍解释三件事里唯一的新词。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 13 | 顶部「回到开头：不是内容差」；中部大字「搜不到，是标签缺了」+ 一条命令行 `/seo audit 你的域名` + `ListStack` 两行（先跑一次让它列缺的 / 缺什么补什么别猜）；底部「不看报告就补标签，等于闭着眼改」 | `ListStack`(2) + `g-codepill` + `g-title-lg` | 大字先压入，命令行打印，两行依次落位 | 命令行那一行 | 1.5s |
| 14 | 顶部「SKILL 日报 · 第 6 期」；中部大字 CTA「三样最常缺的／补完就能被读懂」+ 三张卡（结构化数据 / 站点地图 / canonical）+ 两枚 chip（canonical = 这页的正式地址 / 只留一个）；底部「仓库：AgriciDaniel / claude-seo · MIT · 素材 2026-12-01 实截」 | `CardGrid`(3) + `g-cta` + 期号角标 | CTA 压入，三卡依次落位，chip 最后 | 第三张卡 canonical | 1.5s |
