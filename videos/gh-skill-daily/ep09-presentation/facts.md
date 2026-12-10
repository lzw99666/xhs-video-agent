# facts.md · Skill 日报 第 9 期 · yusufkaraaslan/Skill_Seekers

> 调研日 2026-12-05。gh-daily 线选题卡即调研层（`gh-daily/candidates/yusufkaraaslan__Skill_Seekers.json`），本文件补的是"选题卡里没有、但稿子要用"的事实与教学设计。
> 所有数字带出处；没有出处的一律不写。

## 一、信源清单

| # | 信源 | 类型 | 取用日期 | 用途 |
|---|---|---|---|---|
| S1 | `gh-daily/candidates/yusufkaraaslan__Skill_Seekers.json`（fetch.py 产物，2026-12-05） | 选题卡 | 2026-12-05 | star 15,409 / delta +4 / fork 1,584 / MIT / Python / 创建 2025-10-17 / push 2026-11-27 / `top_paths` |
| S2 | `github.com/yusufkaraaslan/Skill_Seekers` 仓库页（Playwright 深色实截） | 一手页面 | 2026-12-05 | 15.4k star / 1.6k fork / 937 commits / 53 issues / 11 PRs / v3.11.0 / 61 contributors / 28 branches / 38 tags / 顶层 16 个目录项 |
| S3 | `README.md`（api.github.com 取全文，21,015 bytes） | 一手文档 | 2026-12-05 | 18 种来源、22 种目标、19 种客户端、40 个 MCP 工具、3,900+ 测试、质量分与 `--index`、15–45 分钟的口径 |
| S4 | `git/trees/HEAD?recursive=1`（GitHub API） | 一手数据 | 2026-12-05 | 共 3,320 项，未截断；docs 2,245 / tests 384 / src 375 / ui 105 / examples 69 / configs 12 / helm 17 / distribution 17 |
| S5 | `github.com/.../tree/development/docs` 目录页（实截） | 一手页面 | 2026-12-05 | docs 下 17 个子目录（含 `zh-CN`），另有 10 个 md 文件 |
| S6 | README「All 18 source types」与「Why it matters」两段（实截） | 一手页面 | 2026-12-05 | 十八行 create 命令；六条卖点原文（99% faster / 500+ 行 SKILL.md / RAG chunks / multi-source / 22 targets / 3,900+ tests） |

## 二、关键数据（逐条带出处）

| 事实 | 值 | 出处 |
|---|---|---|
| star / fork | 15,409 / 1,584（页面读数 15.4k / 1.6k） | S1 / S2 |
| 单日增星（对比 12-03） | +4 | S1 |
| commits / issues / PRs | 937 / 53 / 11 | S2 |
| 版本 / release 数 | v3.11.0 / 36 个 | S2 |
| license / 语言 | MIT / Python 3.10+ | S1 / S3 |
| 仓库总项数 | 3,320（`recursive=1` 未截断） | S4 |
| docs / tests / src / configs | 2,245 / 384 / 375 / 12 | S4 |
| docs 子目录 | 17 个（含 `zh-CN`）+ 10 个 md | S5 |
| src 子包 | 16 个（`cli/parsers/extractors` / `mcp/tools` / `services` / `sync` / `web`…） | S4 |
| 来源类型 | 18 种：文档站 / 本地代码库 / GitHub / PDF / Word / EPUB / Jupyter / OpenAPI / PowerPoint / AsciiDoc / 本地 HTML / RSS / Man page / 视频 / Confluence / Notion / Slack / Discord 导出 | S3 / S6 |
| 导出目标 | 22 种（Claude / Gemini / OpenAI / LangChain / LlamaIndex / Pinecone / Cursor / Windsurf / Cline / IBM Bob / Atlas…） | S3 |
| 客户端自动安装 | 19 种 AI coding agent（Claude Code / Cursor / Copilot / Amp / Goose…） | S3 |
| MCP 工具 | 40 个 | S3 |
| 测试 | 3,900+ | S3 / S6 |
| 处理时长 | 作者口径：几天的数据准备 → 15–45 分钟 | S3 / S6 |
| 代码分析 | 三流（代码 AST / 文档 / 社区 issue+PR）；C3.x 加 10 种 GoF 设计模式检测、9 种语言、从测试抽用法示例 | S3 |
| 质量分 | `skill-seekers quality <dir> --threshold <分>`，分数由用户定的线卡 | S3 |
| 全文索引（选购项） | `create <源> --index` → 生成 `scripts/search.py` + SQLite FTS5 索引，AI 先搜 `file#anchor` 再读 | S3 |
| 生成的 SKILL.md | 500+ 行，带例子、模式、指南 | S3 / S6 |
| 安装三步 | `pip install skill-seekers` → `skill-seekers create <源>` → `skill-seekers package output/<名> --target claude`（得 zip） | S3 |
| 增量 / 变更检测 | 文档变更检测 + 计划重抓 + 通知；流式抓大文档集 | S3 |

## 三、抽象概念 → 视觉比喻映射

| 概念 | 画面怎么演 |
|---|---|
| "AI 读长文档会编" | 一摞厚文档 + 一个自信的气泡答案，气泡上盖红章"编的"，页码对不上 |
| "先编一本目录" | 一摞纸被拆成一排小文件卡，前面单独立一张目录卡；目录卡放大，指向其中一个文件 |
| "先看目录再翻页" | 放大镜先落在目录行，再跳到那一页（`Magnifier` + 文件行） |
| "18 种来源" | 一排来源卡：文档站 / GitHub / PDF / Word / PPT / 视频 / Notion / Confluence，逐张亮 |
| "一次准备、22 种目标" | 中央一个资料库，右侧扇出 6 个目标卡（Claude / LangChain / LlamaIndex / 向量库 / Cursor / zip） |
| "三流抓取" | 三条管道汇进一个盒子：代码 / 文档 / issue |
| "质量分" | 0–10 的刻度条，一根红线卡在 7，低于线的资料卡被退回 |
| "3,320 项文件" | 目录树逐行滚：docs 2,245 / tests 384 / src 375 / configs 12 |
| "全文索引" | 关键词打进搜索框，命中一行 `file#anchor`，再翻到那一页 |

## 四、教学设计

### ① 教学目标
看完能说出"AI 读我的文档还会编，是因为我塞给它的是一堆碎片、没有目录"；并且知道今晚能 `pip install skill-seekers`，拿一份自己最熟的 PDF 跑一次 `create`，看它编出来的目录长什么样。

### ② 观众前置假设
- **已知**：用过 ChatGPT / Claude 传文件或贴长文；知道"上下文"大概是"AI 一次能读多少字"；知道 GitHub 是放代码的地方。
- **未知**：不知道 SKILL.md 是什么、不知道 RAG、不知道 AST / 设计模式检测；没听过 `skills` CLI / MCP。
- **术语解释到哪一层**：SKILL.md → "给 AI 的一份说明书兼目录"；上下文 → "它一次能读的字数"；RAG 不上术语，直接说"先查目录再翻页"；AST → "把代码拆成结构，认得出函数和类"；索引 → "像书后面的关键词表"。

### ③ 每个例子的完整上下文
- **200 页文档**：不是虚构的具体产品，是"一份产品手册 / 课程讲义"的量级（脚本里说"两百页"是给观众一个体感量级，不是某个真实文件）。它回答的失败方式是"页码和条款编得很像"——这是长文档问答最常见的失败，不是胡言乱语，是**局部真实 + 位置错乱**。
- **18 种来源**：不是为了凑数，是因为观众手上的资料形态不一样（有人是 PDF，有人是官网文档，有人是 YouTube 课程）。片子只举 8 个，注释行写全 18。
- **22 种目标**：为什么值得说——同一份资料，Claude 要 zip，LangChain 要文档块，向量库要切片；不重复抓第二遍是它省钱的地方。片子只举 5 个代表。
- **质量分 7**：7 不是默认值，是 README 示例里的线；脚本明确说"你自己定一条线"，避免观众以为有魔法阈值。

### ④ 体验翻译
- "拆成小文件 + 一份目录" → 体感：AI 不再一次吞 200 页，回答时能说出"这是第几章第几节"。
- "先搜关键词再读文件" → 体感：问同一个问题，它翻的是对的那一页，不是整本瞎猜。
- "一次准备导出 22 种" → 体感：换工具不用重来一遍。
- "3,320 项 / 3,900 个测试" → 体感：这不是周末脚本，是有人认真维护的东西（一句话带过，不展开）。

### ⑤ 结尾落点
动作：搜 `Skill_Seekers` → `pip install` → 拿一份你最熟的 PDF 跑 `create` → 看生成的目录。
回收句：开头那份被 AI 编出来的答案，病根是丢给它的是一堆碎片，不是一本有目录的书。

### ⑥ 论证链 / 叙事弧
一句话锁死顺序：**它为什么会编（碎片没目录）→ 这个项目怎么补（先编目录）→ 能抓什么、怎么装 → 仓库里长什么样 → 抓得准不准（三流 + 质量分）→ 抓完能去哪、怎么省（22 目标 + 索引）→ 谁该装 → 今晚怎么做。**

逐章承接：
- hook（1–2 拍）演失败现场 + 点名仓库，留"它凭什么不编"的缺口；
- what（3–4 拍）回答"它到底做什么"（拆文件 + 编目录 + 按需翻）与"能喂什么"（18 种来源）；
- install（5 拍）回答"我拿得到吗"（三条命令 + 一个 zip + 19 种客户端）；
- tree（6–7 拍）回答"东西在哪"（3,320 项 / 三个目录 / 中文文档）；
- 技能①（8–9 拍）回答"抓得准吗"（三流 + 模式检测 + 质量分）；
- 技能②③（10–11 拍）回答"抓完能干什么 / 怎么少读错"（22 目标 + 全文索引）；
- for-you（12 拍）回答"我该不该装"（含明确的别装情形）；
- verdict（13–14 拍）压成一句 + 给今晚的动作，回收拍 1。
