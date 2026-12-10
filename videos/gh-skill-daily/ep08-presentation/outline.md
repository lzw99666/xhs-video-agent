# outline.md · 分镜大纲（gh-skill-daily/ep08 · 8 章 14 步 · 140–170s 档）

> 竖版 1080×1440（`--ratio=3:4`），主题 `github-dark`（底 `#0d1117` / 字 `#f0f6fc` / 描边 `#3d444d` / 卡 `#010409` / 次文字 `#9198a1` / 链接蓝 `#2f81f7` / 橙 `#f0883e`）。
> 结构：**hook 2 → what 2 → install 1 → 项目结构树 2 → 技能① 2 → 技能②③ 2 → for-you 1 → verdict 2**（14 拍 == `script.md` 拍数 == `narrations.ts` 总长）。
> 版式统一 `.stage-3band`：`band-top` 钩子行 / `band-main` 主视觉 ≥55% / `band-foot` 注释行（带信源标注）。
> **首帧即封面**：拍 1 自带期号「SKILL 日报 · 第 8 期」+ 大标题「AI 做的 PPT / 一眼假」+ 三张同款白底紫渐变页叠在一起 + 一个红色「AI 味」印章。
> 转场：同章内「同窗口内容重绘」（110ms 终态）；跨章「整体上移 20px + 淡入」。
> `beats.json` 为排布计划版（估时 4.9 字/秒）；出片后以 `raw\marks.json` 为准。

## 素材（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` → `src/assets/repo.png` | `github.com/zarazhangrui/frontend-slides` 深色仓库页，Playwright 实截 3200×1800（含仓库头 / 33.7k star / 2.6k fork / MIT / 顶层 4 目录 + 8 文件 / v2.1.0） | 2026-12-04 | 2 |
| `assets/repo-hero.png` → `src/assets/repo-hero.png` | 上图的仓库头 + 文件列表 + About 面板裁切（2480×1380） | 2026-12-04 | 2 |
| `assets/templates-dir.png` → `src/assets/templates.png` | `github.com/.../tree/main/bold-template-pack/templates` 实截（34 个风格文件夹同屏） | 2026-12-04 | 7 |
| `assets/templates-list.png` → `src/assets/templates-list.png` | 上图的 Name 列裁切（2480×1200，11 个风格目录名可读） | 2026-12-04 | 7 |
| `assets/skill-core.png` → `src/assets/skill.png` | `blob/main/SKILL.md` 渲染页实截（frontmatter + 5 条核心原则） | 2026-12-04 | 4、10 |
| `assets/skill-principles.png` → `src/assets/skill-principles.png` | 上图的正文裁切（2280×1190，核心原则 1–5 全可读） | 2026-12-04 | 4、10 |
| `assets/og-cover.png` → `src/assets/og-cover.png` | 仓库官方 OG 封面（opengraph.githubassets.com，1200×600） | 2026-12-04 | 14 |

**降级**：无。3 张 github.com 实截（仓库页 / templates 目录页 / SKILL.md 正文）+ 1 张官方 OG，未伪造界面；拍 3 的三张"样片"是本片自绘的示意图（口播明说是"它生成的三张首页"），不冒充仓库截图，也不带任何仓库水印。
**口径**：`33.7k star / 2.6k fork / 30 commit / v2.1.0 / 4 目录 8 文件 / 34 套模板 / 12 套预设 / 3 张样片 / 1920×1080` 均为 2026-12-04 实测或 S3/S4 原文；口播取整说"三万三千星"，注释行写实测值。

## 01 · 一眼假（hook）｜2 步

**叙事衔接**：不铺背景。第一帧就是观众自己交过的那份东西；第 2 拍给仓库名 + 星数，并把"它先给你看三张"说出口（动作前移，回应 11-15 教训）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「SKILL 日报 · 第 8 期」；中部三张同款白底紫渐变页叠成一小摞（标题居中 / 圆角卡 / 三列图标），右上盖一枚红章「AI 味」；底部「你交上去的那份 · 老板一眼就看出来」 | `CardGrid`（3 张同款页）+ 红章 | 三张页先后落位叠齐，红章最后压下，大字压入 | 红章「AI 味」 | 1.5s |
| 2 | 顶部「三万三千星 · 它先给你看三张」；左侧真实仓库页截图（含 33.7k star / MIT）；右侧三张风格迥异的样片缩略 + 一行「conservative / bold / wildcard」；底部「2026-12-04 实截 · MIT · JavaScript」 | 真实图 `repo-hero.png` + 三张样片缩略 | 截图自左滑入，样片三张自右依次弹入，星数徽章放大一次 | `33.7k` 与三张样片 | 1.5s |

## 02 · 病根是平均值（what）｜2 步

**叙事衔接**：先解释"为什么假"（它按最常见的样子排），再给它的解法第一步（三张样片 + 只读一份规范）——为后面"它怎么防复发"立靶。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 3 | 顶部「它不问你要什么风格」；左侧 `ChatBubbles`（你：想要高级一点 → AI：好的，已生成）；右侧三张不同风格样片并排，第二张被光标选中放大；底部「一张保守 · 一张大胆 · 一张野路子 · 你指一张」 | `ChatBubbles` + `CardGrid` | 对话先出两句，三张样片自下升起，选中框落到第二张 | 三张样片 + 选中框 | 1.5s |
| 4 | 顶部「只读你选中的那一份」；中部三层抽屉：索引（一排小卡）→ 预览卡（一张）→ 完整 `design.md`（厚册），只有第三层被拉开；右侧真实 `SKILL.md` 核心原则第 4 条截图；底部「Progressive Disclosure · 核心原则 #4」 | `DocStack`（三层）+ 真实图 `skill-principles.png` | 三层抽屉自上而下依次出现，第三层滑开 | 第三层抽屉 | 1.5s |

## 03 · 怎么装（install）｜1 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 5 | 顶部「两行装完 · 产出一个文件」；左侧 `Terminal` 两行命令（`/plugin marketplace add` / `/plugin install frontend-slides@frontend-slides`）；右侧一个 HTML 文件图标 + 三个「无」标签（无 npm / 无构建 / 无依赖）；底部「双击就能放映」 | `Terminal` + `DocStack`（单文件） | 终端两行逐行打印，右侧文件卡与三枚标签依次亮 | 两行命令 | 1.5s |

## 04 · 项目结构树（tree）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 6 | 顶部「顶层 4 个目录 · 8 个文件」；中部 `FolderTree` 通栏逐行列出顶层（`.claude-plugin` / `bold-template-pack` / `plugins/frontend-slides` / `scripts` / `SKILL.md` / `STYLE_PRESETS.md` / `animation-patterns.md` / `html-template.md` / `viewport-base.css`），当前行高亮；右侧真实仓库页文件列表截图对照；底部「12 套内置预设 + 34 套大胆模板」 | `FolderTree` + 真实图 `repo-hero.png` | 目录行自上而下逐行点亮，第 6 行停住放大 | `SKILL.md` 那一行 | 1.5s |
| 7 | 顶部「三个目录值得翻」；中部真实 `templates` 目录页截图（34 个风格文件夹同屏）逐行滚动高亮；右侧三个目录名竖排（`templates` / `scripts` / `plugins`）随口播依次点亮；底部「每套 = design.md + preview.md」 | 真实图 `templates-list.png` + 目录标签组 | 截图自下向上滚动，三个标签逐个亮 | `templates` 目录行 | 1.5s |

## 05 · 技能① · 它怎么防 AI 味（skill1）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 8 | 顶部「禁做清单 · 仓库自己写的」；中部三行禁项卡（紫渐变配白底 / Inter · Arial / 圆角卡 + 彩色左边框），每行打红叉；底部「Avoid generic AI-generated aesthetics · SKILL.md」 | `CardGrid`（3 行禁项）+ 红叉 | 三行依次落下并逐个打叉 | 第三个红叉 | 1.5s |
| 9 | 顶部「连自己都防」；左侧引文卡「模型会收敛到 Space Grotesk → 故意避开」；右侧三张样片上叠着被划掉的假标签（`preview` / `Option A` / 模板名），划掉后露出真实首屏；底部「Preview authenticity rules · NON-NEGOTIABLE」 | `BrowserWindow`（样片）+ `Magnifier` | 假标签先出现，红线逐条划掉，样片回到干净状态 | 划掉假标签那一下 | 1.5s |

## 06 · 技能②③ · 不塌 · 能转换（skill23）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 10 | 顶部「1920×1080 · 不可谈判」；中部一块 16:9 画布整体缩进手机竖框，左右留黑边，内容不重排；右侧真实 `SKILL.md` 第 5 条截图；底部「fixed stage · 不为手机重排」 | 真实图 `skill-principles.png` + `BrowserWindow`（手机框） | 画布缩进手机框，黑边从两侧长出来 | 黑边与未变形的版面 | 1.5s |
| 11 | 顶部「已有 PPT 也能用」；中部 `PipelineFlow` 四步（抽出原文 / 图片备注 / 确认 / 套新皮）；下方两枚密度条（讲演型 1–3 条 / 阅读型 4–8 条）；底部「extract-pptx.py · 密度两档」 | `PipelineFlow` + `BarChart`（两档密度） | 四步自上而下点亮，两根密度条随后生长 | 第四步「套新皮」 | 1.5s |

## 07 · 谁该装（for-you）｜1 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 12 | 顶部「该装 / 别装」；左右两列卡：左（每周交汇报 / 学生 / 产品 / 运营），右（必须套公司模板 / 多人同时改 / 改字要改代码）；底部「它给的是单个 HTML 文件」 | `CardGrid`（2 列） | 左右两列分别从两侧滑入，右侧卡描边转橙 | 右侧「别装」列 | 1.5s |

## 08 · 结论（verdict）｜2 步

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 13 | 顶部「它治的不是不会设计」；中部 `LoopArrow` 一圈：你要什么 → 说不清 → 给平均值 → 一眼假，箭头回到起点；圈心一句「先给三个具体的，让你指」；底部「平均值不是能力问题」 | `LoopArrow` | 四个节点依次点亮，箭头绕一圈闭合，圈心文字最后压入 | 闭合的箭头 | 1.5s |
| 14 | 顶部「SKILL 日报 · 第 8 期」；中部 `TimelineRail` 三步（搜仓库名 → 只要三张样片 → 挑一张再开工）；右侧官方 OG 封面缩略；底部「回收：开头那份一眼假，病根是跳过了挑样片」 | `TimelineRail` + 真实图 `og-cover.png` | 三步依次点亮，OG 缩略淡入，期号压入 | 第三步「挑一张」 | 1.5s |
