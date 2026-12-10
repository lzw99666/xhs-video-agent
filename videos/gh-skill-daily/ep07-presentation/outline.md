# outline.md · 分镜大纲（gh-skill-daily/ep07 · 8 章 14 步 · 140–170s 档）

> 竖版 1080×1440（`--ratio=3:4`），主题 `github-dark`（底 `#0d1117` / 字 `#f0f6fc` / 描边 `#3d444d` / 卡 `#010409` / 次文字 `#9198a1` / 链接蓝 `#2f81f7` / 橙 `#f0883e`）。
> 结构：**hook 2 → what 2 → install 1 → 项目结构树 2 → 技能① 2 → 技能②③ 2 → for-you 1 → verdict 2**（14 拍 == `script.md` 拍数 == `narrations.ts` 总长）。
> 版式统一 `.stage-3band`：`band-top` 钩子行 / `band-main` 主视觉 ≥55% / `band-foot` 注释行（带信源标注）。
> **首帧即封面**：拍 1 自带期号「SKILL 日报 · 第 7 期」+ 大标题「AI 编的引用 / 查无此文」+ 文件堆里两张红章引文卡 + 放大镜。
> 转场：同章内「同窗口内容重绘」（110ms 终态）；跨章「整体上移 20px + 淡入」。
> `beats.json` 为排布计划版（估时）；出片后以 `raw\marks.json` 为准。

## 素材（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` → `src/assets/repo.png` | `github.com/K-Dense-AI/claude-scientific-skills` 深色仓库页，Playwright 实截 3200×2200，含仓库头 + 59.3k star / 5.2k fork / MIT + 顶层目录 + About 简介 | 2026-12-02 | 2 |
| `assets/skills-dir.png` → `src/assets/skills-dir.png` | `github.com/.../tree/main/skills` 实截（177 个技能目录同屏，首屏可见 `13c-metabolic-flux` … `cellprofiler`） | 2026-12-02 | 7 |
| `assets/citation-skill.png` → `src/assets/citation-skill.png` | `skills/citation-management/SKILL.md` 实截（frontmatter 的 allowed-tools / compatibility / metadata + "Critical for maintaining citation accuracy" 段） | 2026-12-02 | 8 |
| `assets/og-cover.png` → `src/assets/og-cover.png` | 仓库官方 OG 封面（opengraph.githubassets.com） | 2026-12-02 | 14 |

**降级**：无。4 张全是真实素材（3 张 github.com 实截 + 1 张官方 OG），未伪造界面。
**口径**：`59,266 星 / 177 技能 / 3,497 文件 / 80 库 / 7 域名` 均为 2026-12-02 实测；`18%` 为 2023 年 Scientific Reports 论文的 GPT-4 结果，注释行必须写明「2023 · GPT-4 · 636 条引用」，不得表述为 2026 年模型现况。

## 01 · 查无此文（hook）｜2 步

**叙事衔接**：不铺背景。第一帧就是"引用挨个点开、两张红章"的那一屏；第 2 拍报 18% 与仓库名，并把"一行装完、挑一个就能试"说出口（动作前移，回应 11-15 教训）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「SKILL 日报 · 第 7 期」；中部大字「AI 编的引用／查无此文」+ `DocStack` 五张引文卡（两张盖红章「查无此文」「DOI 不符」）+ 右侧 `Magnifier` 扫过；底部「你让 AI 补的参考文献 · 敢直接交吗」 | `DocStack` + `Magnifier` | 卡片自下而上落位，红章逐个压下，放大镜自右扫入，大字最后压入 | 「查无此文」四个字 | 1.5s |
| 2 | 顶部「18% 是编的 · 有个仓库专治」；左侧真实仓库页截图；右侧三行数据（59,266★ / 177 技能 / 3,497 文件）；底部「2023 · GPT-4 · 636 条引用（Scientific Reports）」 | 真实图 `repo.png` + `g-data` 三行 | 截图自左滑入，18% 徽章先落，三行数据逐行落位 | `18%` 与 `59,266` | 1.5s |

## 02 · 缺的是流程（what）｜2 步

**叙事衔接**：先否掉"它坏 / 它笨"这种归因，再给正面机制——它缺的是工序；为后面"仓库把工序写下来"立靶。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 3 | 顶部「它没让 AI 更懂科学」；左侧 `ChatBubbles`（你：补几篇参考文献 → AI：好的，已补 5 篇）；右侧 `PipelineFlow` 四步（查库／翻页／核验／给出处），四步逐个亮；底部「缺的不是知识，是把'先查再写'写下来」 | `ChatBubbles` + `PipelineFlow`(4) | 对话气泡先出，右侧四步自上而下点亮 | 第四步「给出处」 | 1.5s |
| 4 | 顶部「一个技能 = 一个文件夹 + 一份说明书」；中部 `FolderTree` 两行（`citation-management/` → `SKILL.md`）+ 三枚 `g-codepill`（allowed-tools / compatibility / metadata）；底部「写清能用什么、依赖谁、怎么验」 | `FolderTree` + `g-codepill`×3 | 文件夹先落位，SKILL.md 滑入，三枚代码条依次打印 | `SKILL.md` 那行 | 1.5s |

## 03 · 怎么装（install）｜1 步

**叙事衔接**：从"工序"转到"今晚怎么装上"——一行命令、三个宿主、一条提醒（别全开）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 5 | 顶部「一行装完 · 先挑一个」；中部 `Terminal` 五行（npx skills add K-Dense-AI/scientific-agent-skills / ✓ 177 skills / 选择要装的技能 / ✓ citation-management / done）；下方三枚宿主 chip（Claude Code / Cursor / Codex）；底部「装完别全开」 | `Terminal` + `g-chips` | 终端逐行打印，chip 最后弹入 | 第 1 行命令与第 4 行选择 | 1.5s |

## 04 · 项目结构树★（tree）｜2 步

**叙事衔接**：装完先别跑——先看仓库重心。两拍从「3,497 个文件里挑三个目录」收到「177 个目录就是 177 条流程」。

**信息池**：顶层 5 个目录 `skills`（2,025 文件 / 177 技能）· `tests`（370 文件）· `docs`（362 文件）· `scripts`（1 文件）· `.github`（10 文件）；其余是根文件（README / LICENSE / AGENTS.md / plugin.json / pyproject.toml）。完整树 3,497 个 blob，未截断（`cache/ghq/ep07/`）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 6 | 顶部「3,497 个文件 · 只有 3 个目录有用」；左侧 `FolderTree` 5 行（`skills` 2,025 高亮 / `tests` 370 / `docs` 362 / `scripts` 1 / `.github` 10）；右侧三枚图例（说明书 / 测试 / 图鉴）；底部「其余是图和脚本，不用逐个看」 | `FolderTree`(5) + `g-legend` | 5 行自上而下落位，三个有用目录依次亮起 | `skills` 行 | 1.5s |
| 7 | 顶部「177 个目录 = 177 条流程」；中部真实 `skills/` 目录页截图；下方五枚技能 chip（生信 / 化学 / 临床 / 统计 / 论文写作）；底部「一个流程一个家 · 点进去是能照着做的步骤」 | 真实图 `skills-dir.png` + `g-chips` | 截图自下浮入，chip 依次弹入 | 截图里 `citation-management` 附近 | 1.5s |

## 05 · 技能①：管引用（skill1）｜2 步

**叙事衔接**：清单有了，挑最痛的那个看——先给三步流程，再给"七道门"的证据；从"长什么样"到"为什么编不了"。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 8 | 顶部「citation-management · 三步」；左侧真实 `SKILL.md` 截图；右侧 `PipelineFlow` 三步（找论文 / 提元数据 / 核验 + BibTeX）；底部「OpenAlex · PubMed · 谷歌学术 → CrossRef · arXiv → BibTeX」 | 真实图 `citation-skill.png` + `PipelineFlow`(3) | 截图自左滑入，三步自上而下点亮 | 第三步「核验」 | 1.5s |
| 9 | 顶部「它想编，得先过七道门」；中部七枚域名 chip 排成门禁（api.openalex.org / api.crossref.org / eutils.ncbi… / doi.org / export.arxiv.org / api.datacite.org / pmc.ncbi…）；底部「7 个数据源写死在 compatibility 里 · 流程 ≠ 提示词」 | `g-gates` 七枚 + `Magnifier` | 七枚 chip 逐个亮起，放大镜扫过前四枚 | 第 3、7 枚域名 | 1.5s |

## 06 · 技能②③：查与算（skill23）｜2 步

**叙事衔接**：引用只是"写"这一环；再补"查"和"算"两个环节，证明它管的是一整条链，不是单点。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 10 | 顶部「database-lookup · 80 个库」；左侧 `g-dbgrid` 三列库名（PubChem / ChEMBL / UniProt / COSMIC / ClinicalTrials / FRED…）；右侧 `PipelineFlow` 三步（写清条件 / 翻页 / 交出可复现记录）；底部「先问清楚，再查；缺条件不许猜」 | `g-dbgrid` + `PipelineFlow`(3) | 库名逐行落位，右侧三步点亮 | 「可复现」那一行 | 1.5s |
| 11 | 顶部「statistical-analysis · 先查假设」；中部 `TimelineRail` 四步（估计量 / 假设 / 效应量 / APA 报告）；下方红框注「数值检查 ≠ 假设成立」；底部「它不替你下结论」 | `TimelineRail`(4) + `g-note` | 四步自左向右点亮，红框最后压入 | 红框那句 | 1.5s |

## 07 · 谁该装（foryou）｜1 步

**叙事衔接**：三个技能讲完，拆"跟我有没有关系"——按"你手上有没有一篇要交的论文"分，不用职业标签。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 12 | 顶部「先看你手上有没有要交的论文」；上部 `CardGrid` 三张（查文献 / 跑统计 / 写论文）；下部两栏（左绿勾：该装 3 条；右灰叉：别装 2 条——只做排版 / 不做科研）；底部「2.72.0 已拆出 docx·pdf·pptx·xlsx」 | `CardGrid`(3) + `g-two` 双栏 | 三卡依次落位，左栏先亮，右栏随后 | 右栏「只做排版」 | 1.5s |

## 08 · 收口（verdict）｜2 步

**叙事衔接**：回到拍 1 那两张红章，把结论压成一句能带走的话 + 今晚一个动作，最后报仓库全名与"别全装"。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 13 | 顶部「回到开头：不是它坏」；中部大字「缺的是查库的流程」+ 命令行 `npx skills add K-Dense-AI/scientific-agent-skills` + `ListStack` 两行（只装 citation-management / 拿正在写的作业试）；底部「先查库，再补引用」 | `ListStack`(2) + `g-codepill` + `g-title-lg` | 大字先压入，命令行打印，两行依次落位 | 命令行那一行 | 1.5s |
| 14 | 顶部「SKILL 日报 · 第 7 期」；中部 `CardGrid` 两卡（仓库全名 K-Dense-AI/scientific-agent-skills / 旧名也搜得到）+ 一排 177 个开关只亮 1 个；底部「别一次装 177 个 · 官方 OG 封面 · 素材 2026-12-02 实截」 | `CardGrid`(2) + `g-switches` + 真实图 `og-cover.png` | 两卡落位，开关排逐个熄灭只留 1 个，期号角标最后 | 唯一亮着的那 1 个开关 | 1.5s |
