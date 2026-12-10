# facts.md · 调研卡（Skill 日报第 3 期 · tt-a1i/archify）

> 本线（专题-skill日报）的调研层由 `gh-daily/fetch.py` 选题卡承担（CODEBUDDY.md 第 8 条），本文件把选题卡 + 公网交叉的结果落成调研卡，供 gates 与后续 retro 追溯。
> 抓取时间：2026-11-07 10:35 CST。所有 star 数为实时 API 拉取，非二手。

## 一、信源清单

| # | 信源 | 类型 | 用途 |
|---|---|---|---|
| S1 | GitHub API `repos/tt-a1i/archify` + `git/trees?recursive=1` | 一手 | star/fork/license/created/pushed、1189 文件 / 150 目录 / 15 顶层目录 |
| S2 | 仓库 `README.md`（36,646 字符，@main，2026-11-07 拉取） | 一手（官方） | 功能、安装、十种图型、校验链、交互键位 |
| S3 | `gh-daily/shot.py tt-a1i/archify`（本机 Chrome 无头截图 github.com 深色页） | 一手（自采） | 仓库页真实截图 + 页面实际配色 |
| S4 | 仓库 `docs/assets/*.png`（@main，2026-11-07 拉取） | 一手（官方产物） | 架构图 / 时序图 / explainer / 架构对比 6 张真实截图 |
| S5 | `gh-daily/fetch.py` 当日候选池快照 `history/2026-11-07.json` | 一手（自采） | Δstar +12,362（对比 2026-10-11 基线） |

交叉核对：S1（API 元数据）与 S3（页面渲染的 star 数 94.2k）一致；S2（功能描述）与 S4（产物截图）一致——README 说"可交互 HTML"，S4 的 `archify-demo-route.png` 里确有 Path 面板与路径高亮，不是渲染示意图。

## 二、关键数据（逐条出处）

| 数据 | 值 | 出处 |
|---|---|---|
| Star | 94,218 | S1（`stargazers_count`，2026-11-07 10:35） |
| 今日新增 | +12,362 | S5（与 2026-10-11 快照对比） |
| Fork | 6,417 | S1 |
| License | Apache-2.0 | S1 |
| 语言 | JavaScript | S1 |
| 建仓 | 2026-04-15 | S1（`created_at`） |
| 最后 push | 2026-11-07 | S1 |
| 稳定版 | v3.2.0（2026-10-18） | S2 徽章 + CHANGELOG 锚点 |
| 安装量 | 130K+ | S2（skills.sh 徽章） |
| 文件 / 目录 / 顶层目录 | 1189 / 150 / 15 | S1（`git/trees?recursive=1`，`truncated=false`） |
| 图型数量 | 10 | S2「Ten diagram types」表 |
| 支持 agent | Claude Code / Codex CLI / Cursor / OpenCode | S2「Works with…」 |
| explainer 示例 | API P99 80ms → 600ms，均值几乎不动 | S2「Ask a question, get a one-page answer」+ S4 `explainer-p99-zh.png` |
| 校验项 | schema / layout / HTML-SVG / route / label-to-route clearance | S2「Atomic validation before delivery」 |
| 出处机制 | 节点标 `SRC n`，跳到 Git 校验过的文件与行区间，钉在单个 public commit | S2「Source evidence, only when requested」 |

## 三、抽象概念 → 视觉比喻映射

| 抽象概念 | 画面怎么表现 | 用拍 |
|---|---|---|
| 「一句话」输入 | 两个对话气泡（你 → 生成） | 2 |
| 「拖框连线」的旧方式 | 三个虚线空框 + 虚线连接，叠「不用了」 | 2 |
| 可交互（不是死图） | 真实时序图 + Path 面板（Web App → API → Postgres，3 节点 2 步） | 4 |
| 仓库重心 | 15 行目录树，`archify` 行高亮蓝 | 6 |
| 三个要看 | 三行清单，第一行描边发光 | 7 |
| 适配层 | 竖向管道：integrations → DeepSeek Harness → Hermes Agent → 你的 agent | 8 |
| 出处角标 | 架构图上叠 3 枚 `SRC n` + 一行代码路径卡 | 9 |
| 画完就过期 | 四点时间轴，第 3 点变红 | 10 |
| 十种图型 | 七行清单（时序/数据流/状态机/表关系/类图/目录树/时间线）+ 官方页签「10 types」 | 11 |
| 一问一页 | 真实中文 explainer 截图 | 12 |

## 四、教学设计

**1. 教学目标（看完能做什么）**
看完能：知道有一个叫 archify 的开源 skill，能在自己现有项目里让它读一遍代码、再画一张带出处的架构图；知道它不保证架构对，只保证图和来源对得上。

**2. 观众前置假设**
知道 AI 能读代码、用过或听说过 Claude Code / Cursor 这类工具；但**不知道**"架构图可以不是手工画的"，也**没试过**让 agent 直接产出可交互的网页图。不需要懂 schema、commit、渲染器。

**3. 每个例子的完整上下文**

- **例子 A（拍 3–4）「浏览器调接口，接口查缓存」**
  - 什么问题：想知道"一句话出图"到底出的是什么。
  - 候选从哪来：README「Start from a description — no repository required」给的原句就是 `Browser -> API -> Redis cache -> PostgreSQL fallback`；画面里的路径面板取自仓库 `docs/assets/archify-demo-route.png`（官方 checked-in 产物，非我编造）。
  - 为什么是这几个：它是最小可验证的链路（3 节点 2 步），观众一眼能判断"这图对不对"，不需要领域知识。
- **例子 B（拍 9）「SRC n → archify/bin/archify.mjs:118」**
  - 什么问题：凭什么信这张图不是 AI 瞎画的。
  - 候选从哪来：README 说 Evidence-backed Architecture 节点标 `SRC n`、跳到 Git 校验的文件与行区间；画面里的路径取仓库 `archify/bin/archify.mjs`（真实存在，S1 树里可见）。
  - 为什么是它：用这个仓库自己的入口文件当例子，闭环最强——"它画的图里，出处能指回它自己"。
- **例子 C（拍 12）「P99 从 80ms 涨到 600ms，均值几乎没动」**
  - 什么问题：一张图装不下的问题怎么办。
  - 候选从哪来：README 原文的 explainer 示例句 + 官方中文产物 `explainer-p99-zh.png`。
  - 为什么是它：尾延迟是"均值掩盖问题"的经典现场，观众能立刻理解"为什么需要一整页而不是一张图"。

**4. 体验翻译**
"94,218 星 / 今日 +12,362"不解释成"很火"，而是翻译成"**今天一天涨了一万二**"——量级落到人可感知的尺度。"1189 个文件"翻译成"顶层只有 15 个目录"，把"多"转成"有结构"。"十种图型"不逐条解释，只点七个名词让人感到"覆盖面宽"。

**5. 结尾落点**
可执行建议：把 archify 丢给 agent，让它先读完你现在的项目、再画一张；钩子回收句："画歪的地方，就是它没看懂的地方"——回收拍 1「画成一张能讲清楚的图」与拍 9「它能读你的仓库」。

**6. 论证链 · 叙事弧（一句话锁死）**
> 画图最费劲 → 有人把它压成一句话（它是谁、多火）→ 出来的不是死图（能点）→ 怎么装 → 仓库重心在哪 → 凭什么信它（带出处）→ 还能画别的、还能答一整页 → 谁该装 / 它不保什么 → 今天做一件事。

每章承接：2 承 1 的"费劲"给解法；3 给主体与量级；4 承"给你一张"翻成"能点"；5 从"好用"进"怎么用"；6 承"装完先别急着用"；7 承 6 的"只有三个"；8 承 7 的"另外两个"；9 承"目录只是地图"回到能力；10 承 9 的出处治什么病；11 承"架构图"扩展到其他图型；12 承 11 的"图不够用"；13 收人群；14 落到动作并回收开头。

## 五、实证清单

本篇**无第一人称经历表述**（无"我做过 / 我实测 / 我踩过坑"），故不需要逐条列证。所有描述均指向 S1–S5 的可核验来源；未做本地安装实测，稿中也没有声称做过。
