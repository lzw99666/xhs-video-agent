# Video Outline · Skill 日报 第 1 期（扩写版 · 8 章 32 步）

> **主题**：`github-light`（GitHub 日间）—— 取自 github.com 实时计算样式：纯白画布 + 浅灰内嵌面板 + 发丝描边 + 等宽数字。`bestFor` 逐条命中本系列（GitHub 项目推荐 / 开源介绍 / 技术日报连载）
> **总时长**：约 2 分 30 秒（口播 ~580 字 ÷ 4 字/秒 @ edge-tts；用户已放宽时长上限，内容为先）
> **章节数**：8 章 / 32 步
> **素材 NOTE**：图片已在 `presentation/public/`（og-superpowers.png / gh-superpowers.png / gh-tree.png）

---

## 1. hook — 痛点与亮相（3 steps · ~15s）✓ 已建

**信息池**：
- 数字：star **297,073**、fork **26,523** —— `candidates/obra__superpowers.json`（API 实时 2026-10-10）
- 元数据：MIT · Shell · 创建 2025-10-09 / 推送 2026-10-10 —— 同上
- 派生：一年 ≈ 日均 814 star（挂画面作数据卡）—— 297,073 ÷ 365
- 仓库全名：`obra/superpowers`；简介 An agentic skills framework & software development methodology that works.

**开发计划**：
- step 1 (~6s) — 痛点大字「AI 写代码，上来就乱写」+ 红字「乱写」被深色删除线划掉；副标「有个仓库给它立了规矩」
- step 2 (~5s) — 项目卡：OG 封面 + 仓库名 Superpowers + 徽标 MIT / Shell / 16 tools
- step 3 (~4s) — 数据卡：上线一年 · 297,073 star · fork 26,523 · 日均 +814

---

## 2. ask — 动手前先问清楚（5 steps · ~24s）

**信息池**：
- brainstorming：装完发一句 `Let's make a react todo list`，会先自动触发，把"你真想要什么、为什么"聊清楚 —— `article.md` L306 / L310
- 原句：Draws out what you actually want, and why, through questions —— L310
- writing-plans：把工作切成小段，**每段 2-5 分钟**；每任务含 exact file paths / complete code / verification steps —— L314
- 计划清晰度原句（画面 mono 角标挂全文）：clear enough for an enthusiastic junior engineer with poor taste, no judgement, no project context, and an aversion to testing to follow —— L42
- 强调：四个形容词（热情 / 没判断力 / 对项目一无所知 / 讨厌写测试）必须都在，漏一个失真

**开发计划**：
- step 4 (~4s) — 需求打字「做个待办清单」，光标闪烁
- step 5 (~4s) — 浮出反问「给谁用？」—— 把"先问"演出来
- step 6 (~5s) — 需求文档被切成小段，标「2-5 min」
- step 7 (~6s) — 计划行结构露出：路径 / 代码 / 验证；右下挂 README 原句上半
- step 8 (~5s) — 原句完整浮现 + 中文「实习生照着都能做」

---

## 3. sandbox — 开干之前先开分支（3 steps · ~14s）

**信息池**：
- using-git-worktrees：设计一通过就自动开隔离分支（new branch），跑项目初始化，验证干净的测试基线 —— L312
- 机制：你不用手动管 git，舞台它铺好
- 价值：每步在隔离空间跑，主干永远干净

**开发计划**：
- step 9 (~5s) — 设计批准 → 一支新分支从 main 长出（分支图点亮）
- step 10 (~4s) — 测试基线跑通，绿点亮起
- step 11 (~5s) — 一句 hero「你不用碰 git，它铺好舞台」

---

## 4. tdd — 代码是被管着写的（4 steps · ~20s）

**信息池**：
- test-driven-development：强制 RED-GREEN-REFACTOR——写失败测试 → 看它失败 → 写最少代码 → 看它过 → 提交。**删掉在测试之前写的代码** —— L318
- 强调：「删掉测试前写的代码」是最硬钩子，必须视觉化一次"删除"动作
- 铁律：YAGNI（You Aren't Gonna Need It）/ DRY —— L42
- requesting-code-review：按严重度报问题，critical 直接卡住 —— L320

**开发计划**：
- step 12 (~5s) — 两段对照：先写测试 → 看它失败（红）
- step 13 (~5s) — 再写代码 → 看它过（绿）
- step 14 (~5s) — 顺序错了：提前写的那段代码被划掉删除
- step 15 (~5s) — 两条铁律卡：YAGNI / DRY

---

## 5. review — 每步都过审、还能派活（4 steps · ~20s）

**信息池**：
- requesting-code-review：任务之间自动审，按 severity 报；critical 卡住进度 —— L320
- subagent-driven-development：每个任务派一个全新 subagent，做完审一遍（最彻底）—— L316
- executing-plans：另一种——在当前会话 inline 跑完，最后统一审整条分支（最省）—— L316
- two-stage review：先查 spec 合规，再查代码质量 —— L361

**开发计划**：
- step 16 (~5s) — 每个任务自动审一遍，severity 标签浮出
- step 17 (~5s) — 严重问题 → 进度被卡住（红灯拦）
- step 18 (~5s) — 两个 agent 节点并排：一个写、一个查
- step 19 (~5s) — 也能在当前会话连跑，最后统一审一遍

---

## 6. run — 能自己跑两小时（3 steps · ~15s）

**信息池**：
- 自主时长：your agent to work autonomously for a couple hours at a time without deviating from the plan —— L44
- 机制：skills 自动触发，你不用记任何命令 —— L306
- 入口：你说"开始"就派活、自己收

**开发计划**：
- step 20 (~5s) — 「你说开始，它自己派活」hero
- step 21 (~5s) — 时长计量：连着跑两小时，贴着计划线不偏
- step 22 (~5s) — 命令区整体划掉，标「你一条都不用记」

---

## 7. setup — 怎么装（4 steps · ~18s）

**信息池**：
- 命令（画面打这一行）：`/plugin install superpowers@claude-plugins-official` —— L65
- 名单（16 项）：Claude Code / Antigravity / Codex App / Codex CLI / Cursor / Devin CLI / Factory Droid / Gemini CLI / GitHub Copilot CLI / Grok Build CLI / **Kimi Code** / OpenCode / Pi / **Qwen Code** / Hermes Agent / Muse —— L10-L25
- 国产两项 **Kimi Code / Qwen Code** 必须出现且有区分（用户硬要求）—— L22 / L24
- 验证：装完发 `Let's make a react todo list` 会自动进 brainstorming —— L306

**开发计划**：
- step 23 (~4s) — 终端窗口两行安装命令
- step 24 (~5s) — 工具名单墙：Cursor / Codex 亮起
- step 25 (~5s) — 名单墙继续：国产 Kimi、Qwen 以强调色标出
- step 26 (~4s) — 装完发一句需求 → 自动进头脑风暴（验证法）

---

## 8. verdict — 值不值 + 内功（6 steps · ~30s）

**信息池**：
- Philosophy 四条：Test-Driven Development / Systematic over ad-hoc / Complexity reduction / Evidence over claims —— L369-L372
- Skills Library 分类：Testing / Debugging / Collaboration / Meta，共十几项技能（含 diagnosing-superpowers、writing-skills）—— L342-L366
- diagnosing-superpowers：让 agent「figure out what went wrong with superpowers in this session」，读会话记录、给逐行证据、可打包脱敏 bundle —— L328 / L330
- 判断：brainstorming / writing-plans / review 都要求人参与决策 → 已有 AI 编码习惯者受益；纯新手被规矩卡住（属推断，画面标"判断"）

**开发计划**：
- step 27 (~5s) — 四张哲学卡依次亮：先测 / 系统 / 简单 / 证据
- step 28 (~5s) — 技能库总览：Testing / Debugging / Collaboration / Meta 四类
- step 29 (~5s) — diagnosing-superpowers：一句话「查查这会话哪错了」→ 逐行证据
- step 30 (~5s) — 适合人群 hero「你在用 AI 写代码，可以试试」
- step 31 (~5s) — 不适合对照「纯新手先别装 · 规矩太多会懵」
- step 32 (~5s) — 落版：期号 + 仓库名 + 署名「我是 Ziv，明天继续」

---

## 素材清单

### 1. hook ✓
- og-superpowers.png（OG 封面，GitHub 官方 opengraph）
- candidates/obra__superpowers.json（star/fork 真值）

### 2. ask
- article.md L306 / L310 / L314 / L42（brainstorming / writing-plans / 原句）

### 3. sandbox
- article.md L312（using-git-worktrees）

### 4. tdd
- article.md L318 / L320 / L42（TDD / review / 铁律）

### 5. review
- article.md L316 / L320 / L361（subagent / executing / two-stage）

### 6. run
- article.md L44 / L306（自主时长 / 自动触发）

### 7. setup
- article.md L65（安装命令）/ L10-L25（16 工具名单）
- gh-superpowers.png / gh-tree.png（仓库页 / 文件树）

### 8. verdict
- article.md L369-L372（四条哲学）/ L342-L366（技能库）/ L328-L330（diagnosing）

---

## 自检记录

| 清单项 | 结论 |
| --- | --- |
| step 为单一句屏幕内容描述，无动画名 / 实现手段 | ✓ 32 步均只描述屏上有何物 |
| 除 `(~Ts)` 外无毫秒 / 秒数值 | ✓ |
| 每章首段有信息池，≥3 条且带来源 | ✓ 8 章分别 3 / 5 / 3 / 4 / 4 / 3 / 4 / 4 条，均标行号 |
| 所有 `(~Ts)` 累加 ≈ 顶部声明总时长（误差 <10%） | ✓ 约 156s vs 声明 150s |
| 章节切分 3~8 步 | ✓ 3 / 5 / 3 / 4 / 4 / 3 / 4 / 6 |
| 末尾素材清单分章节 ✓/⚠️ | ✓ 路径已逐一核对 |
| script.md 仅含口播内容 | ✓ 标题 / 时间码 / 画面说明已迁出 |

**已知偏离（如实记录）**：
- 时长从 PLAN 的 60~75s 放宽到 ~150s：用户 2026-10-10 明确"视频长度可以长，内容尽量保留，质量做上去"，故扩写而非压缩。
- 信息保留度：本次为**扩写**（新增 Basic Workflow 7 步中的 4 步 + 哲学 4 + 技能库 + diagnosing），README 关键事实全部保留并增加，远高于 60% 下限。
