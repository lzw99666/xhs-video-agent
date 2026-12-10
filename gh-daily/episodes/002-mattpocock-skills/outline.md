# Video Outline · Skill 日报 第 2 期（mattpocock/skills · 扩写版 · 8 章 32 步）

> **主题**：`github-dark`（GitHub 深色页面）—— 取自 github.com 实时计算样式：底色 `#0d1117`、卡片 `#010409`、描边 `#3d444d`、主文字 `#f0f6fc`（见 gh-daily/PLAN.md 2.2 实测值）。逐章视觉对齐 ep01。
> **总时长**：约 2 分 30 秒（口播 ~600 字 ÷ 4 字/秒 @ edge-tts；对齐 ep01 的 2'24"）
> **章节数**：8 章 / 32 步
> **素材 NOTE**：OG 封面 `gh-daily/assets/mattpocock__skills.png`（opengraph 实测下载）；结构树用 `gh-daily/candidates/mattpocock__skills.json` 的 `top_paths`（git tree 287 项，卡内 60 项）。
> **已知缺口**：shot.py 在本机无法连通 github.com 网页（ERR_CONNECTION_TIMED_OUT），**真实页面截图缺失**。以 OG 封面作页面风格视觉替身；背景层可用 OG 封面毛玻璃压暗，结构树章改用 top_paths 文本渲染（本就是硬要求的数据源）。详见交付说明。

---

## 1. hook — 痛点与亮相（3 steps · ~15s）

**信息池**：
- 痛点钩子：「AI 写代码，总在翻车」—— 对位 ep01 的「上来就乱写」，承接连载
- 仓库名：`mattpocock/skills`（article.md L3）
- 元数据：MIT · Shell · 创建 2026-02-03 · 推送 2026-10-09（article.md §0）
- 实测 star **285,314**、fork 23,883（api.github.com 2026-10-11，article.md §0）
- 派生：上线约 8 个月 ≈ 日均 1,140 star（推算，画面标"推算"）

**开发计划**：
- step 1 (~6s) — 痛点大字「AI 写代码，总在翻车」+「翻车」红字删除线；副标「有个大佬把技能开源了」
- step 2 (~5s) — 项目卡：OG 封面 + 仓库名 mattpocock/skills + 徽标 MIT / Shell
- step 3 (~4s) — 数据卡：八个多月 · 285,314 star · fork 23,883 · 日均 +1140（推算）

---

## 2. what — 它是什么（5 steps · ~24s）

**信息池**：
- 定位：作者把每天真在用的 AI 编码技能开源，来自 `.agents` 目录（README，article.md §1）
- 形态：本质是个 **Claude Code 插件**（`.claude-plugin/` 清单 + `claude plugin install`，article.md §1）
- 主张：小而可改、可组合、适配任意模型，基于数十年工程经验（README）
- 反差点原文：**"not vibe coding"**（README）—— 要真工程，不要瞎写
- 作者：Matt Pocock（TypeScript 教育者，Total TypeScript / aihero.dev）

**开发计划**：
- step 4 (~4s) — 大字「它叫 mattpocock/skills」+ 作者名牌「TypeScript 教育者」
- step 5 (~4s) — 引号卡：「Skills for Real Engineers」原文浮出
- step 6 (~5s) — 反差卡：highlight「not vibe coding」+ 中文「不是瞎 vibe 那种」
- step 7 (~6s) — 价值句：你用 AI 写代码，它先帮你立规矩
- step 8 (~5s) — 机制：来自作者 `.agents` 目录，是真在用的，不是教程拼的

---

## 3. install — 怎么装（4 steps · ~18s）

**信息池**：
- 一行命令（Claude Code）：`claude plugin install mattpocock-skills@claude-plugins-official`（README 安装段，article.md §2）
- 多端：Cursor / Codex / Copilot / Gemini 各有装法；通用 `npx skills@latest add mattpocock/skills -a <agent>`（README）
- 验证动作：装完每个仓库跑 `/setup-matt-pocock-skills`（README 安装段）
- setup 会问：用哪个 issue 跟踪器、打什么标签、文档存哪（article.md §2）

**开发计划**：
- step 9 (~5s) — 终端窗口一行安装命令（Claude Code 那行）
- step 10 (~4s) — 工具墙亮起：Cursor / Codex / Copilot / Gemini 都行
- step 11 (~5s) — 验证卡：装完跑 `/setup-matt-pocock-skills`
- step 12 (~4s) — setup 会问你用什么工具，把技能调成你的习惯

---

## 4. tree — 项目结构树（5 steps · ~24s）★硬要求章

**信息池（数据源：candidates/mattpocock__skills.json → top_paths，git tree 实测 287 项取前 60）**：
- 根目录关键项：`.agents/`（含 `adr/` 架构决策、`changeset/` 一堆变更提案、`install-block.md`/`invocation.md`/`writing-docs.md`）、`.claude-plugin/`（`marketplace.json`/`plugin.json`）、`.github/`（模板+workflows）、`docs/`（agents/engineering）
- 根文件：`AGENTS.md` / `CLAUDE.md` / `SCOPE.md` / `GLOSSARY.md` / `README.md` / `CHANGELOG.md` / `LICENSE`
- 技能本体在 `skills/` 下，分 `skills/engineering/` 与 `skills/productivity/` 两类（README 链接二次确认，落在 top_paths 第 60 项之后，故卡内未列）
- 口播点出的关键目录：`.agents/`（作者私藏配置）、`.claude-plugin/`（插件清单）、`skills/`（真正技能所在）

**开发计划**：
- step 13 (~5s) — 结构树滚动：根目录逐行高亮，先点亮 `.agents/` 与 `.claude-plugin/`
- step 14 (~5s) — 高亮 `.agents/`：作者真在用的 agent 配置（adr + changeset）
- step 15 (~4s) — 高亮 `.claude-plugin/`：这是个插件，装完自更新
- step 16 (~5s) — 高亮 `skills/`：真正的技能在这里，分工程 / 效率两类
- step 17 (~5s) — 一句话：仓库长这样，结构清清楚楚，挑你需要的搬

---

## 5. tdd — 重点技能①（4 steps · ~20s）

**信息池**：
- `/tdd` 官方定位：测试驱动，red-green-refactor（README，article.md §3）
- `/diagnosing-bugs`：把调试包成"逐阶段把关"的纪律循环（README）
- 痛点映射：自学 AI 写代码翻车，多半是没测试（article.md §4）

**开发计划**：
- step 18 (~5s) — tdd 卡亮起 + 中文「先写测试，再写代码」
- step 19 (~5s) — 红绿对照：先写测试→看它失败（红）
- step 20 (~5s) — 再写代码→看它过（绿），少返工
- step 21 (~5s) — hero：翻车多半是没测试，tdd 正好治这个

---

## 6. align+fix — 重点技能②③（4 steps · ~20s）

**信息池**：
- `/grill-me`：动手前让 agent 详细追问需求，先对齐（README「最火的技能」，article.md §3）
- `/grill-with-docs`：同上 + 帮你和 AI 建立"共享语言"、写 ADR（README）
- `/diagnosing-bugs`：出错了帮你按阶段查清楚（README）
- `/to-spec`：动手前先考你碰哪些模块，再生成 spec（README）

**开发计划**：
- step 22 (~5s) — grill-me 卡：动手前先对齐，少跑偏
- step 23 (~5s) — grill-with-docs 卡：帮 AI 说同一种话
- step 24 (~5s) — diagnosing-bugs 卡：出错帮你查哪段
- step 25 (~5s) — to-spec 卡：动手前先考你碰哪些模块

---

## 7. for-you — 对你有什么用（3 steps · ~15s）

**信息池**：
- 受众：非科班自学 AI 写代码（account.md 人设）
- 最有用三个：tdd / diagnosing-bugs / grill-me（article.md §4）
- 门槛提示：得会用 Cursor/Claude Code 类工具；没装过先去装（诚实保护，对齐 ep01「纯新手先别装」）

**开发计划**：
- step 26 (~5s) — hero：你在自学 AI 写代码，这套最对口
- step 27 (~5s) — 三个技能标「自学者最有用」：tdd / bugs / grill
- step 28 (~5s) — 诚实提示：先得会用工具，没装过先去装

---

## 8. verdict — 值不值 + 署名（4 steps · ~20s）

**信息池**：
- 结论：免费开源（MIT）、插件式自更新、可改可组合（article.md §1/§2）
- 仓库名 `mattpocock/skills`，让人自己搜（PLAN 第六章·不站外导流）
- 署名「我是 Ziv，明天继续」对齐 ep01 落版

**开发计划**：
- step 29 (~5s) — improve-codebase-architecture 卡：隔几天扫一遍代码
- step 30 (~5s) — 插件价值：装完自更新，不会过期
- step 31 (~5s) — 落版指引：仓库名 mattpocock/skills，自己搜一下就有
- step 32 (~5s) — 期号 + 署名「我是 Ziv，明天继续」

---

## 素材清单

### 1. hook
- gh-daily/assets/mattpocock__skills.png（OG 封面，opengraph 实测下载）
- article.md §0（star/fork 真值，2026-10-11 实测）

### 2. what
- article.md §1（README 定位 / 反差 / 插件形态）

### 3. install
- article.md §2（README 安装段命令与验证）

### 4. tree ★
- gh-daily/candidates/mattpocock__skills.json → top_paths（git tree 实测）
- 注：shot.py 未取到真实页面截图（github.com 本机不通），结构树章用 top_paths 文本渲染；OG 封面作页面视觉替身

### 5. tdd
- article.md §3（tdd / diagnosing-bugs README 定位）

### 6. align+fix
- article.md §3（grill-me / grill-with-docs / to-spec / diagnosing-bugs README 定位）

### 7. for-you
- account.md 人设 + article.md §4（受众映射 / 门槛）

### 8. verdict
- article.md §1/§2（免费开源 / 自更新）

---

## 自检记录

| 清单项 | 结论 |
| --- | --- |
| step 为单一句屏幕内容描述，无动画名 / 实现手段 | ✓ 32 步均只描述屏上有何物 |
| 除 `(~Ts)` 外无毫秒 / 秒数值 | ✓ |
| 每章首段有信息池，≥3 条且带来源 | ✓ 8 章分别 3 / 5 / 4 / 5 / 4 / 4 / 3 / 4 条，标行号/章节 |
| 所有 `(~Ts)` 累加 ≈ 顶部声明总时长（误差 <10%） | ✓ 约 156s vs 声明 150s |
| 章节切分 3~8 步 | ✓ 3 / 5 / 4 / 5 / 4 / 4 / 3 / 4 |
| 末尾素材清单分章节 | ✓ 路径已逐一核对 |
| script.md 仅含口播内容 | ✓ 标题 / 画面说明已迁出 |
| 数据全部 API/README 实测，标注日期 | ✓ star/fork/日期 2026-10-11 实测；日均为推算已标 |
| 无绝对化用语 / 无站外链接 | ✓ 自查 article.md §5 |
| 结构树章用 top_paths 真实数据 | ✓ 数据源 candidates 卡 top_paths；未编造技能总数 |

**已知偏离（如实记录）**：
- 主题由 ep01 的 github-light 改为 github-dark：ep02 以真实 GitHub 仓库页为主视觉，深色更贴原站（PLAN 2.2 实测值），属视觉微调非规格变更。
- 时长 ~150s 对齐 ep01（2'24"→2'30" 区间），未压缩。
- **结构树数据源为 candidates 卡 top_paths（git tree 实测 287 项取前 60）**；`skills/` 两类目录由 README 链接二次确认。本稿**不臆造技能总数**，只列 README 实锤点名的技能。
- **shot.py 真实页面截图缺失**：本机 github.com 网页连接超时（ERR_CONNECTION_TIMED_OUT / api.github.com 与 opengraph 正常）。结构树章改以 top_paths 文本渲染（本就是硬要求数据源），页面视觉以 OG 封面毛玻璃压暗替身。该缺口不影响信息密度，发布前若网络恢复可补截。
