# outline.md · 分镜大纲（gh-skill-daily/ep09 · 8 章 14 步 · 140–170s 档）

> 竖版 1080×1440（`--ratio=3:4`），主题 `github-dark`（底 `#0d1117` / 字 `#f0f6fc` / 描边 `#3d444d` / 卡 `#010409` / 次文字 `#9198a1` / 链接蓝 `#2f81f7` / 橙 `#f0883e`）。
> 结构：**hook 2 → what 2 → install 1 → 项目结构树 2 → 技能① 2 → 技能②③ 2 → for-you 1 → verdict 2**（14 拍 == `script.md` 拍数 == `narrations.ts` 总长）。
> 版式统一 `.stage-3band`：`band-top` 钩子行 / `band-main` 主视觉 ≥55% / `band-foot` 注释行（带信源标注）。
> **首帧即封面**：拍 1 自带期号「SKILL 日报 · 第 9 期」+ 大标题「喂了 200 页文档 / AI 还是编」+ 一摞文档 + 一个自信的气泡 + 红章「编的」。
> 转场：同章内「同窗口内容重绘」（110ms 终态）；跨章「整体上移 20px + 淡入」。
> `beats.json` 为排布计划版（估时 4.9 字/秒）；出片后以 `raw\marks.json` 为准。

## 素材（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/repo-hero.png` → `src/assets/repo-hero.png` | `github.com/yusufkaraaslan/Skill_Seekers` 深色仓库页实截（2160×1370 裁切：仓库头 15.4k star / 1.6k fork / 937 commits / 28 branches / 38 tags / About 面板） | 2026-12-05 | 2 |
| `assets/repo-files.png` → `src/assets/repo-files.png` | 上页文件列表裁切（1440×1500：`.claude` → `skills/skill-seekers` 16 个顶层项） | 2026-12-05 | 6 |
| `assets/docs-dirs.png` → `src/assets/docs-dirs.png` | `github.com/.../tree/development/docs` 实截（1440×1960：17 个子目录，`zh-CN` 在列） | 2026-12-05 | 7 |
| `assets/sources.png` → `src/assets/sources.png` | README「All 18 source types」段实截（1460×1340：18 行 create 命令 + 右侧注释） | 2026-12-05 | 4 |
| `assets/why.png` → `src/assets/why.png` | README「Why it matters」段实截（1480×760：99% faster / 500+ 行 SKILL.md / 22 targets / 3,900+ tests） | 2026-12-05 | 9 |
| `assets/og-cover.png` → `src/assets/og-cover.png` | 仓库官方 OG 封面（1200×600） | 2026-12-05 | 14 |

**降级**：无。4 张 github.com 实截（仓库页 / 文件列表 / docs 目录页 / README 两段）+ 1 张官方 OG，全部 2026-12-05 现场采集，未伪造界面；拍 1 的文档堆与气泡、拍 3 的拆文件示意是本片自绘（口播明说"会被拆成一个个小文件"），不冒充截图。
**口径**：`15.4k star / 1.6k fork / 937 commits / 53 issues / 11 PRs / v3.11.0 / 3,320 项 / docs 2,245 / tests 384 / src 375 / configs 12 / 18 种来源 / 22 种目标 / 19 种客户端 / 40 个 MCP 工具 / 3,900+ 测试` 均为 2026-12-05 实测或 S3/S4 原文；口播取整说"一万五千星""三千三百多项"。

## 01 · 编的（hook）｜2 步

**叙事衔接**：不铺背景。第一帧就是观众自己做过的那件事；第 2 拍点名仓库 + 1.5 万星，并把"先编一本目录"说出口（动作前移，回应 11-15 教训）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「SKILL 日报 · 第 9 期」；中部一摞厚文档（`DocStack`，页角标 `200 页`）+ 右侧一个回答气泡（三行字：第三章 / 第 4.2 条 / 退款 30 天）；气泡右上盖红章「编的」；底部「你问它第三章 · 它答得很顺」 | `DocStack` + `ChatBubbles`（单条）+ 红章 | 文档摞先落位，气泡弹出，红章最后压下 | 红章「编的」 | 1.5s |
| 2 | 顶部「一万五千星 · 先给文档编目录」；中部真实仓库页截图（`repo-hero`，含 15.4k star / MIT / 937 commits）；右侧竖排三个数字（15.4k ★ / 1.6k fork / MIT）；底部「2026-12-05 实截 · Python · v3.11.0」 | 真实图 `repo-hero.png` + 数字条 | 截图自下滑入，三个数字逐个跳数，星标放大一次 | `15.4k` | 1.5s |

## 02 · 先编目录（what）｜2 步

**叙事衔接**：回答"它怎么做到不编"——不是塞更多字，是拆文件 + 编目录；再说"能喂什么"。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 3 | 顶部「拆成小文件 · 前面放一份总目录」；中部左侧一摞文档，右侧拆成 6 张小文件卡（`第 1 章`…`第 6 章`）+ 最前面一张高亮目录卡（`目录 · SKILL.md`）；放大镜落在目录第 3 行再跳到第 3 章卡；底部「先看目录 · 问哪章翻哪章」 | `DocStack` + `CardGrid`（文件卡）+ `Magnifier` | 文件卡自左向右依次铺开，目录卡最后压在最前，放大镜跳一次 | 目录卡与放大镜落点 | 1.5s |
| 4 | 顶部「十八种来源 · 一条命令一种」；中部通栏真实 README 截图（`sources`，18 行 create 命令）；上方一排来源 chip（网页文档 / GitHub / PDF / Word / PPT / 视频 / Notion / Confluence）随口播点亮；底部「全部 18 种见仓库 README · 2026-12-05」 | 真实图 `sources.png` + chip 组 | 截图淡入，8 个 chip 逐个亮，第 3 个（PDF）放大一次 | `manual.pdf` 那一行 | 1.5s |

## 03 · 怎么装（install）｜1 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 5 | 顶部「三步 · 得到一个 zip」；中部 HTML 自绘深色终端三行（`pip install skill-seekers` / `skill-seekers create <源>` / `skill-seekers package output/x --target claude`）；右侧一个 zip 卡 + 一排客户端 chip（Claude Code / Cursor / Copilot / Cline / Windsurf，标 `19 种`）；底部「装完就有 output/<名>.zip」 | 自绘终端 + zip 卡 + chip | 三行逐行打印，zip 卡落下，chip 依次亮 | 第三行 package | 1.5s |

## 04 · 项目结构树（tree）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 6 | 顶部「三千三百多项 · docs 占七成」；中部 `FolderTree` 通栏逐行列出顶层（`docs 2,245` / `tests 384` / `src 375` / `ui 105` / `examples 69` / `configs 12` / `helm 17` / `distribution 17`）+ 右侧真实文件列表缩略；当前行高亮；底部「git/trees 全量 3,320 项 · 未截断」 | `FolderTree` + 真实图 `repo-files.png` | 目录行自上而下逐行点亮，`docs` 行停住放大 | `docs 2,245` | 1.5s |
| 7 | 顶部「三个目录值得记」；中部真实 `docs` 目录页截图通栏（17 个子目录），`zh-CN` 行高亮；右侧三张卡（`src` 16 个包 / `configs` 12 份预设 / `tests` 384 项）；底部「中文文档单独一个目录」 | 真实图 `docs-dirs.png` + `CardGrid`（3 卡） | 截图自下向上滚到 `zh-CN`，三张卡依次亮 | `zh-CN` 行 | 1.5s |

## 05 · 技能① · 抓得准（skill1）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 8 | 顶部「不是复制粘贴」；中部 `PipelineFlow` 三条支流（代码 AST / 文档 / issue+PR）汇进一个盒子；下方两行 chip（10 种设计模式 / 9 种语言 / 测试当用法示例）；底部「C3.x 代码分析管线 · README」 | `PipelineFlow` + chip | 三条支流依次亮，汇入盒子，chip 随后弹出 | 汇入点 | 1.5s |
| 9 | 顶部「抓完先打分」；中部一根 0–10 刻度条（`BarChart` 式），红色阈值线卡在 7，左侧三张资料卡高于线（8.6 / 7.9 / 7.2）、右侧一张 5.4 被退回；下方真实 `why` 截图条（3,900+ tests）；底部「skill-seekers quality --threshold 7」 | 自绘刻度条 + 真实图 `why.png` | 刻度条生长，红线落下，右侧卡变暗并被推回 | 红线 7 | 1.5s |

## 06 · 技能②③ · 能去哪 · 怎么少读错（skill23）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 10 | 顶部「一次准备 · 导出二十二种」；中央一个资料库方块，向右扇出 6 张目标卡（Claude zip / LangChain / LlamaIndex / 向量库 / Cursor / Windsurf），角标 `22 种`；底部「同一份资料 · 不用重抓」 | `LoopArrow`（中心 → 扇出）+ 目标卡 | 资料库先立，六张卡依次弹出 | 六张卡全部到位那一刻 | 1.5s |
| 11 | 顶部「先搜词 · 再读那一页」；中部 `Magnifier` 压在一个搜索框上（输入 `退款政策`），下方一行命中结果 `reference/faq.md#refund`，再向右展开那一页的三行正文；底部「--index · SQLite 全文索引」 | `Magnifier` + 自绘搜索框/文件行 | 关键词逐字打入，命中行高亮，右侧翻出正文 | 命中行 `#refund` | 1.5s |

## 07 · 谁该装（for-you）｜1 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 12 | 顶部「该装 / 别装」；左右两列卡：左（内部文档 / 产品手册 / 课程视频，会被反复问），右（只问一次 / 不想碰命令行 / 要开箱即用）；底部「它给你的是资料包，不是聊天框」 | `CardGrid`（2 列） | 左右两列分别从两侧滑入，右列描边转橙 | 右列「别装」 | 1.5s |

## 08 · 结论（verdict）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 13 | 顶部「不是它笨」；中部 `LoopArrow` 一圈：丢一堆碎片 → 没有目录 → 只能猜 → 答得编，箭头回到起点；圈心一句「先编目录」；底部「碎片不是书」 | `LoopArrow` | 四个节点依次点亮，箭头绕一圈闭合，圈心文字压入 | 闭合的箭头 | 1.5s |
| 14 | 顶部「SKILL 日报 · 第 9 期」；中部 `TimelineRail` 三步（搜 Skill_Seekers → pip install → 拿最熟的 PDF 跑一次 create）；右侧官方 OG 封面缩略；底部「回收：开头那份编出来的答案，缺的是一本有目录的书」 | `TimelineRail` + 真实图 `og-cover.png` | 三步依次点亮，OG 缩略淡入，期号压入 | 第三步 create | 1.5s |
