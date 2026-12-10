# facts.md · Skill 日报 第 8 期 · zarazhangrui/frontend-slides

> 调研日 2026-12-04。gh-daily 线选题卡即调研层（`gh-daily/candidates/zarazhangrui__frontend-slides.json`），本文件补的是"选题卡里没有、但稿子要用"的那部分事实，以及教学设计。
> 全部数字带出处；未标注来源的形容一律不用。

## 一、信源清单

| # | 信源 | 类型 | 取用日期 | 用途 |
|---|---|---|---|---|
| S1 | `gh-daily/candidates/zarazhangrui__frontend-slides.json`（fetch.py 产物） | 选题卡 | 2026-12-03 抓取 | star / fork / license / 语言 / 创建与 push 时间 / `top_paths` 路径树 |
| S2 | `github.com/zarazhangrui/frontend-slides` 仓库页（Playwright 深色实截） | 一手页面 | 2026-12-04 | 33.7k star / 2.6k fork / 30 commits / 27 issues / 45 PRs / v2.1.0 / 顶层 4 目录 + 8 文件 |
| S3 | `README.md`（api.github.com 取全文，35,554 bytes） | 一手文档 | 2026-12-04 | 12 套内置预设、34 套 bold 模板、零依赖单文件、PPT 转换、三张样片配比 |
| S4 | `SKILL.md`（api.github.com 取全文，28,187 bytes） | 一手文档 | 2026-12-04 | 5 条核心原则、反 AI 味禁项、渐进式披露、1920×1080 不可谈判、密度两档、预览真实性规则 |
| S5 | `bold-template-pack/templates/` 目录页（github.com 实截） | 一手页面 | 2026-12-04 | 34 个风格文件夹，每个 `design.md` + `preview.md` |

## 二、关键数据（逐条带出处）

| 事实 | 值 | 出处 |
|---|---|---|
| star | 32,162（12-03 抓取）/ 页面读数 33.7k（12-04） | S1 / S2 |
| fork | 2,462（12-03）/ 2.6k（12-04） | S1 / S2 |
| 单日增星 | +169 | S1 |
| 创建 / 最后 push | 2026-01-28 / 2026-06-23 | S1 |
| license / 语言 | MIT / JavaScript | S1 |
| commits / issues / PRs | 30 / 27 / 45 | S2 |
| 版本 | v2.1.0（Bold Templates，7 个月前） | S2 |
| 顶层结构 | 4 个目录（`.claude-plugin` / `bold-template-pack` / `plugins/frontend-slides` / `scripts`）+ 8 个文件 | S2 |
| 内置预设 | 12 套：4 深色（Bold Signal / Electric Studio / Creative Voltage / Dark Botanical）、4 浅色（Notebook Tabs / Pastel Geometry / Split Pastel / Vintage Editorial）、4 特型（Neon Cyber / Terminal Green / Swiss Modern / Paper & Ink） | S3 |
| bold 模板 | 34 套，每套 `design.md` + `preview.md` | S3 / S5 |
| 样片数量与配比 | 默认 3 张：1 张安全预设 + ≥1 张 bold 模板 + 1 张野路子（wildcard，可自定义设计） | S3 / S4 |
| 舞台 | 每个 deck 固定 1920×1080，整块等比缩放；"Fixed 16:9 Stage (NON-NEGOTIABLE)"，禁止为手机重排 | S4 |
| 产物 | 单个 HTML，内联 CSS/JS，无 npm、无构建 | S3 / S4 |
| 渐进式披露 | 先读轻量索引 → 只看候选的 `preview.md` 出样片 → 用户选定后才读那一套的完整 `design.md`（"exactly one"） | S3 / S4 |
| 反 AI 味禁项 | 紫渐变配白底、Inter/Roboto/Arial/system 字体、可预测布局、饼干模具式卡片；并自曝会收敛到 Space Grotesk，要求避开 | S4 |
| 预览真实性规则 | 样片必须像真实首页，幻灯片上不许出现 `preview` / `Option A/B/C` / 模板名 / 文件路径 / 过程性标注 | S4 |
| 密度两档 | 讲演型/低密度：一页一个观点、1–3 条要点；阅读型/高密度：4–8 条或 4–6 张卡 | S4 |
| PPT 转换 | 抽出原文、图片、备注 → 让用户确认 → 选风格 → 生成带原素材的 HTML | S4 |
| `scripts/` | `extract-pptx.py` / `deploy.sh` / `export-pdf.sh` | S3 |

## 三、抽象概念 → 视觉比喻映射

| 概念 | 画面怎么演 |
|---|---|
| "AI 给的是平均值" | 三张一模一样的白底紫渐变页面叠在一起，边缘对齐，像复印机出来的 |
| "先给看，再让你指" | 三张样片并排成一条胶片，光标在中间那张停住并放大 |
| "渐进式披露" | 三层抽屉：索引（一排小卡）→ 预览卡（一张 A6）→ 完整规范（一本厚册），只拉开最后一层 |
| "禁项清单" | 三行红叉：紫渐变条、Inter 字样、圆角卡片+彩色左边框，逐条划掉 |
| "固定 1920×1080 舞台" | 一块画布整体缩小进手机框，左右留黑边，内容不重排 |
| "34 套模板 = 34 个文件夹" | 目录逐行滚动的真实截图（`templates-list.png`） |
| "谁别装" | 单文件 HTML 被两个人同时拖动的画面 → 冲突（用图标表达，不用假截图） |

## 四、教学设计

### ① 教学目标
看完能说出"AI 做的 PPT 一眼假"不是模型不会设计，而是**没给它具体参照**；并且当晚能在 Claude Code 里装 `frontend-slides`，只用一句话拿到 3 张首页样片，挑一张再往下做。

### ② 观众前置假设
- **已知**：用过 ChatGPT / Claude 做 PPT 或做过页面；知道"插件 / 技能"大概是给 AI 加一份说明书；听过 Claude Code 这个名字。
- **未知**：不知道 `SKILL.md` 是什么、不知道"渐进式披露"、不知道 16:9 固定舞台和响应式的区别。
- **术语解释到哪一层**：`SKILL.md` → "一份写给 AI 的说明书"；渐进式披露 → "先读目录，用到哪份才翻哪份"；固定舞台 → "整块缩放，不重排"；不解释 CSS / JS / frontmatter。

### ③ 每个例子的完整上下文
- **三张样片**：为什么要三张——README 的配比规则是 1 张安全预设（保底、适合正经场合）+ ≥1 张 bold 模板（扩边界）+ 1 张野路子（验证品味）。候选从哪来：12 套内置预设 + 34 套 bold 模板的索引。为什么是这几张：不是随机抽，是"你给不出的那三种方向"。
- **34 套模板**：来自作者另一个设计库 `beautiful-html-templates`，被拆成 34 个文件夹搬进仓库，每套两份文件（说明书 + 预览卡），所以 AI 不必一次读 34 份厚文档。
- **禁项清单**：不是我的总结，是 SKILL.md 的 "Avoid generic AI-generated aesthetics" 原文列举，作者还写了"你仍然会收敛到 Space Grotesk，必须想开点"。
- **1920×1080**：SKILL.md 把它标成 "NON-NEGOTIABLE"，并明确"不要用响应式断点为手机重排内容"——这是它和普通网页生成最大的分歧点。

### ④ 体验翻译
- "不问你想要什么风格" → 观众体感：不用再憋"高级感""性冷淡"这种词。
- "只读选定那一份 design.md" → 体感：AI 不会写着写着把前面的规则忘掉（上下文塞满就跑偏）。
- "整块缩放" → 体感：手机上看着小，但版式不塌、字不挤成两行。
- "单文件 HTML" → 体感：发给别人一个文件就能放，不用装环境。

### ⑤ 结尾落点
动作：搜 `frontend-slides` → 只让它出 3 张样片 → 挑一张再让它开工（不直接要成品）。
回收句：开头"一眼就是 AI 做的"那份东西，病根就是这一步被跳过了。

### ⑥ 论证链 / 叙事弧
一句话锁死顺序：**它为什么一眼假（平均值）→ 病根是没给具体参照 → 它的解法是先给三张让你指 → 它怎么防自己退回平均值（禁项 / 配比 / 只读一份 / 固定舞台）→ 这些在仓库里长什么样 → 谁该装谁别装 → 今晚怎么做。**

逐章承接：
- hook（1–2 拍）抛"一眼假"+"三万三千星"，留"它怎么治"的缺口；
- what（3–4 拍）回答"为什么假"（平均值）与"它第一步做什么"（三张样片），并给出渐进式披露这一层机制；
- install（5 拍）回答"我拿得到吗"（两行命令 + 单文件产物）；
- tree（6–7 拍）回答"东西在哪"（顶层结构与三个目录）；
- 技能①（8–9 拍）回答"它怎么防 AI 味"（禁项 + 样片配比 + 真实性规则）；
- 技能②③（10–11 拍）回答"排版会不会崩 / 我已有的 PPT 怎么办"（固定舞台 + 密度两档 + PPT 转换）；
- for-you（12 拍）回答"我该不该装"（含明确的别装情形）；
- verdict（13–14 拍）压成一句 + 给今晚的动作，回收拍 1。
