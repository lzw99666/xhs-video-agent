# Article · Skill 日报 第 2 期（mattpocock/skills）

> 素材池。所有数字来自 GitHub API 实测（2026-10-11 抓取），禁止编造；行号指向本仓库 README。
> 结构树来自 `gh-daily/candidates/mattpocock__skills.json` 的 `top_paths`（git tree 实测 287 项，卡前 60）；`skills/` 目录由 README 链接二次确认。
> 人设：真诚学习者（非科班自学 AI）。语气口语、有细节、不绝对化。

---

## 0. 实测元数据（GitHub API · 2026-10-11）

| 字段 | 值 | 来源 |
|---|---|---|
| 仓库全名 | `mattpocock/skills` | GitHub API（2026-10-11 抓取） |
| star | **285,314** | 同上（实测 2026-10-11，本篇 fetch 抓取） |
| fork | 23,883 | 同上 |
| 语言 | Shell | 同上 |
| 协议 | MIT | 同上 |
| 创建 | 2026-02-03 | 同上 |
| 最近推送 | 2026-10-09 | 同上 |
| 简介原文 | "Skills for Real Engineers. Straight from my .agents directory." | README L？ |
| 作者 | Matt Pocock（TypeScript 教育者，Total TypeScript / aihero.dev） | README 图片 alt + newsletter 链接 |

派生数据（可上数据卡，需标注"推算"）：
- 上线约 8 个月（2026-02-03 → 2026-10-11 ≈ 250 天），28.5 万 star → 日均约 1,140 star（推算，非官方）。

---

## 1. 它是什么（定位）

- 作者把自己**每天真在用的 AI 编码技能**开源了，直接来自他的 `.agents` 目录（README："Straight from my .agents directory"）。
- 核心主张：真实工程很难，GSD / BMAD / Spec-Kit 这类"接管流程"的工具会夺走你的控制权；这套 skills **小而可改、可组合、适配任意模型**，基于数十年工程经验。
- 关键一句（对 vibecoding 受众极友好）：README 标题下原文 **"not vibe coding"** —— 它要的是"真工程"，不是瞎写。这正是本篇钩子的反差点。
- 形态：它是一个 **Claude Code 插件**（仓库里有 `.claude-plugin/marketplace.json` 与 `plugin.json`，README 用 `claude plugin install` 安装）。插件**自动更新**，不像手抄提示词会过期。

---

## 2. 怎么装（实测安装命令 · README 安装段）

插件式安装，装完**自动更新**（不像手抄提示词会过期）：
- **Claude Code**：`claude plugin install mattpocock-skills@claude-plugins-official`（默认自更新，README 安装段）
- **Codex**：`codex plugin marketplace add mattpocock/skills` + `codex plugin add mattpocock-skills@mattpocock`（启动自更新）
- **Cursor / OpenCode / Devin / Windsurf / Amp / Pi**：`npx skills@latest add mattpocock/skills -a <agent>`（omit `-a` 可选）
- **GitHub Copilot / Gemini CLI** 也各有装法（README 安装段）
- 装完每个仓库跑一次：`/setup-matt-pocock-skills`（README 安装段）—— 它会问你用哪个 issue 跟踪器、打什么标签、文档存哪，把技能调成你的工作流。

> ⚠️ 数据卡只写"一行安装命令 + 一个验证动作"，不铺全部 agent 列表（对齐 ep01 的 QL 取舍）。

---

## 3. 里面有什么（真实结构 · git tree 实测 + README 确认）

**仓库根结构（git tree 前 60 项实测，见 candidates 卡 top_paths）**：
- `.agents/` — 作者真在用的 agent 配置：`.agents/adr/`（架构决策记录，0001/0002）、`.agents/changeset/`（一堆 .md 变更提案）、`install-block.md` / `invocation.md` / `writing-docs.md`
- `.claude-plugin/` — 插件清单：`marketplace.json` / `plugin.json`
- `.github/` — Issue 模板 + workflows
- `docs/` — `docs/agents/` / `docs/engineering/`
- 根文件：`AGENTS.md` / `CLAUDE.md` / `SCOPE.md` / `GLOSSARY.md` / `README.md` / `CHANGELOG.md` / `LICENSE`

**技能本体在 `skills/` 下，分两类（README 链接二次确认，落在 top_paths 第 60 项之后，故卡里未列前 60）**：
- `skills/engineering/` —— 工程类
- `skills/productivity/` —— 效率/协作类

README 明确点名、且适合口播的技能：
- **`/grill-me`**（productivity）——"最火的技能"，动手前让 agent 详细追问你的需求，先对齐再写
- **`/grill-with-docs`**（engineering）—— 同上 + 帮你和 AI 建立"共享语言"、把难讲清楚的决定写进 ADR
- **`/tdd`**（engineering）—— 测试驱动：先写失败测试，再写代码（red-green-refactor）
- **`/diagnosing-bugs`**（engineering）—— 把调试包成"逐阶段把关"的纪律循环
- **`/to-spec`**（engineering）—— 动手前先考你碰哪些模块，再生成 spec
- **`/improve-codebase-architecture`**（engineering）—— 扫描代码库、给你"加深模块"的候选（建议隔几天跑一次）
- **`/setup-matt-pocock-skills`** —— 首次安装后的配置向导

> 说明：README 未给技能总数，本稿**不编造"31 个"这类数字**，只列 README 实锤点名的几项；真正的数量以仓库 `skills/` 目录为准，让观众自己搜。

**调用分类（README Reference 段）**：技能分两类——**User-invoked**（你打字才触发，如 `/grill-me`，负责编排）与 **Model-invoked**（agent 在合适任务时自动调用，承载可复用纪律）。

---

## 4. 对非科班自学 AI 观众的实用价值（本号视角 · 推断标"判断"）

- 痛点对得上：自学 AI 写代码最容易"vibe 翻车"——这套正好是针对"真工程、别瞎写"的技能包。
- 最有用三个（对自学者）：**`/tdd`**（先写测试再写码，少返工）、**`/diagnosing-bugs`**（出错了它帮你查清楚）、**`/grill-me`**（动手前先对齐，少跑偏）。
- 门槛提示（诚实）：要会跑命令行、装过 Cursor/Claude Code 类工具；纯没碰过 AI 编码的新手，先装好工具再回来搬。类比 ep01「纯新手先别装」的保护提示。

---

## 5. 红线自查（写稿前）

- [x] 无绝对化用语：不用"最/第一/必备/100%"。数据卡写"28.5 万 star"是实测，非夸大。
- [x] 无编造：star/fork/日期/安装命令/技能名全部 API 或 README 实测；技能总数不臆造。
- [x] 不站外导流：正文只写仓库名 `mattpocock/skills`，不贴链接、不教搜网址（让人自己搜，对齐 PLAN 第六章）。
- [x] 标题 ≤ 20 字。
- [x] 人设：真诚学习者口吻，结论前置 + 钩子。
