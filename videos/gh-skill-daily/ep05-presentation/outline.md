# outline.md · 分镜大纲（gh-skill-daily/ep05 · 8 章 14 步 · 140–170s 档）

> 竖版 1080×1440（`--ratio=3:4`），主题 `github-dark`（底 `#0d1117` / 字 `#f0f6fc` / 描边 `#3d444d` / 卡 `#010409` / 次文字 `#9198a1` / 链接蓝 `#2f81f7` / tab 橙 `#f0883e`）。
> 结构：**hook 2 → what 2 → install 1 → 项目结构树 3 → 技能① 2 → 技能②③ 2 → for-you 1 → verdict 1**（14 拍 == `script.md` 拍数 == `narrations.ts` 总长）。
> 版式统一 `.stage-3band`：`band-top` 钩子行 / `band-main` 主视觉 ≥55% / `band-foot` 注释行（带信源标注）。
> **首帧即封面**：拍 1 自带期号「SKILL 日报 · 第 5 期」+ 大标题「AI 选错技能」+ 一排技能卡（只亮一张）。
> 转场：同章内「同窗口内容重绘」（110ms 终态）；跨章「整体上移 20px + 淡入」。
> `beats.json` 为排布计划版（估时）；出片后以 `raw\marks.json` 为准。
> 每步必挂 ≥1 个 `components/viz` 元素或真实图像（`元素:` 字段逐拍标注）。

## 素材（真实图像，逐张登记）

| 文件 | 来源 | 日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` | `python gh-daily/shot.py coreyhaines31/marketingskills dark`（github.com 深色仓库页 3200×1800，含 Star 60.1k / Fork 8.8k / 顶层目录 / MIT） | 2026-11-13 | 2 |
| `assets/cro-skill-md.png` | `github.com/.../blob/main/skills/cro/SKILL.md` 实截 1600×1200 @2x（左侧 53 个技能目录 + frontmatter description 全文 + Initial Assessment 段） | 2026-11-13 | 7 |
| `assets/triggers-dir.png` | `github.com/.../tree/main/evals/triggers` 实截（README.md / heldout1-4.json / prompts.json + README 的 Files 段） | 2026-11-13 | 8 |
| `assets/triggers-noise.png` | `github.com/.../blob/main/evals/triggers/README.md` 实截（滚动 1500px，Results 全表 + 跑动噪声段 + 7% 残留段） | 2026-11-13 | 12 |

**降级**：无。4 张真实图像全部到位（其中 3 张为真实 github.com 页面截图），未使用 OG 封面兜底。
**口径**：评测数字全部为仓库 `evals/triggers/README.md` 自述（Sonnet，2026-11-09 跑动），注释行标注来源与采集日期，不称其为第三方基准。

## 01 · 挑错（hook）｜2 步

**叙事衔接**：不铺背景。第一帧就是"装了却没被翻开"的那一屏；第 2 拍报仓库与数字，并埋下"考卷"这条线。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「SKILL 日报 · 第 5 期」；中部一排 8 张技能卡（只第 1 张亮蓝，其余 `--text-mute` 灰），右侧对话气泡「留几个字段？」；压大字标题「AI 选错技能」；底部「你装的转化技能，它一次都没翻」 | `CardGrid`(8, activeIndex=0) + `ChatBubbles`(1) | 卡片自左向右错峰落位，只有第 1 张亮起；标题最后压入 | 灰掉的那 7 张卡 | 1.5s |
| 2 | 顶部「叫 marketing skills」；中部左侧真实仓库页截图（裁到仓库名 + About + star 行），右侧三根数据条（60,073 ★ / 三日 +540 / 53 技能）；底部「github.com 仓库页 · 2026-11-13 实截」 | 真实图 `repo-page.png` + `BarChart`(3) | 截图落位，三根条依次生长 | 第三根条（53 技能） | 1.5s |

## 02 · 它为什么白装（what）｜2 步

**叙事衔接**：先给机制（只看开头那一句），再给后果（该翻的时候没想起来）——为后面"考卷"立靶。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 3 | 顶部「技能是一份说明书」；中部 `DocStack`（53 份叠在一起），右侧只抽出一张、只露出第一行「when the user wants…」；底部「模型不读完 53 份，只看开头那一句」 | `DocStack` + `ListStack`(1 行) | 文档堆落位，抽出的一张 110ms 后亮起 | 被抽出的那一行 | 1.5s |
| 4 | 顶部「白装，不是写得差」；中部三行对比（写得差 ✕ / 那一句没写到点上 ✓ / 该翻没想起来 ✓），下方灰卡一排「没被翻开」；底部「它没想起来，就等于没装」 | `ListStack`(3) + `CardGrid`(4, dim) | 三行自上而下点亮，灰卡最后压暗 | 第三行 | 1.5s |

## 03 · 怎么装（install）｜1 步

**叙事衔接**：从"为什么白装"转到"那你今晚怎么装上"，一行命令 + 一个坑（不指定宿主会装错目录）。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 5 | 顶部「一行装完」；中部终端窗两行（`npx skills add coreyhaines31/marketingskills` / `-a claude-code`），下方 chip「Claude Code / Codex / Cursor」；底部「不指定宿主，可能装进它不读的 .agents/skills」 | `Terminal` + `CardGrid`(3) | 终端逐行打印，chip 最后弹入 | 终端第二行 `-a claude-code` | 1.5s |

## 04 · 项目结构树★（tree）｜3 步

**叙事衔接**：装完先别用——先看仓库重心。三拍从「十个目录」收到「一份说明书」，再翻到「考卷」。

**信息池**：顶层 10 项 `.agents` `.claude-plugin` `.codex-plugin` `.github` `docs` `evals` `scripts` `skills` `tests` `tools`；`skills/` 53 个目录（ab-testing … video）；`skills/cro/` = `SKILL.md` + `references/` + `evals/`；`evals/triggers/` = `README.md` + `prompts.json` + `heldout.json` ×4。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 6 | 顶部「顶层 10 个目录 · 有用的 3 个」；中部 `FolderTree` 10 行（`skills` `evals` `tools` 三行高亮蓝，其余 `--text-mute`）；底部「说明书 / 考卷 / 对外接口」 | `FolderTree`(10) | 10 行自上而下逐行落位 | `evals` 行 | 1.5s |
| 7 | 顶部「打开转化技能」；中部真实 `cro-skill-md.png`（左侧 53 个技能目录 + 右侧 frontmatter 的 description 全文），叠两枚角标「一句话管四件事 / 全都先读产品定义」；底部「github.com blob 页 · 2026-11-13 实截」 | 真实图 `cro-skill-md.png` | 截图自下浮入，两枚角标错峰弹入 | description 那一栏 | 1.5s |
| 8 | 顶部「考卷在 evals」；中部真实 `triggers-dir.png`（README + 四份 heldout + prompts 全在同一屏），叠角标「159 题 / 4×106 条留出题」；底部「heldout = 留出来不看，改描述的人不许读」 | 真实图 `triggers-dir.png` | 截图落位，两枚角标依次弹入 | `heldout*.json` 四行 | 1.5s |

## 05 · 技能①：三道题（skill1）｜2 步

**叙事衔接**：题库有了，问"题怎么出"——三题一组，第三题（擦边）最狠，于是讲擦边为什么难。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 9 | 顶部「每个技能三道题」；中部 `CardGrid`(3)：直接问 / 绕着问 / 擦边（第三张橙边 + 标「near-miss」小字）；底部「另加 12 条非营销题，专门抓误触发」 | `CardGrid`(3) | 三张卡依次落位，第三张橙边最后亮 | 第三张「擦边」 | 1.5s |
| 10 | 顶部「擦边最狠」；中部左侧一张题卡「定价页留几个字段？」，右侧两个技能卡 `cro`（亮）与 `copywriting`（灰），箭头从题卡指向 `cro`、再从 `copywriting` 划掉；底部「写成文案题，就被写文案的抢走」 | `PipelineFlow`(2) + `CardGrid`(2) | 题卡落位 → 箭头自绘 → 错误分支打叉 | `cro` 卡 | 1.5s |

## 06 · 技能②③：判分与成绩（skill23）｜2 步

**叙事衔接**：题出好了，接着是判分口径（六种结果），有了口径才有分数；最后一拍把分数和噪声一起摊开。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 11 | 顶部「判分六种」；中部 2×3 六枚结果 chip（pass / 挑错自家 / 挑到别家 / 没触发 / 误触发 / 跑挂），前三种绿、后三种红；底部「跑挂的不计入分数」 | `CardGrid`(6, 2 列) | 六枚自上而下两列错峰弹入 | 「误触发」红 chip | 1.5s |
| 12 | 顶部「它自己公布的成绩」；中部上排三根条（73% / 58% / 97%），下排真实 `triggers-noise.png`（Results 表 + 噪声段）裁切；底部「同一批题重跑三次：80 / 84 / 88 —— 单次几个点不算数」 | `BarChart`(3) + 真实图 `triggers-noise.png` | 三根条依次生长，截图自右侧滑入 | 中间那根 58% | 1.5s |

## 07 · 谁该装（foryou）｜1 步

**叙事衔接**：分数讲完先拆一个误解——分数高不等于你该装，人群判断按"你有没有这件事"切。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 13 | 顶部「分数高 ≠ 你该装」；中部两栏（左绿勾：自己写落地页 / 自己写定价页 / 没有营销同事；右灰叉：已有固定打法 / 只想要一句 slogan）；底部红字「那是文案需求，不是判断需求」 | `CardGrid`(2 栏) + 勾叉 SVG | 左栏先亮，右栏随后，底部红字最后 | 右栏第二项 | 1.5s |

## 08 · 收口（verdict）｜1 步

**叙事衔接**：回到拍 1 那一屏，把结论压成一句能带走的话 + 当天能做的两个动作。

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 14 | 顶部「SKILL 日报 · 第 5 期」；中部数据卡三行（`60,073 ★` / `53 技能` / `159 题`）+ 大字 CTA「写一句『当用户想要……』，再补一道擦边反例」；底部「它没翻技能，不是不会，是没人告诉它什么时候该翻」 | `ListStack`(3) + 自绘期号角标 | 三行逐行落位，CTA 最后压入 | CTA | 1.5s |
