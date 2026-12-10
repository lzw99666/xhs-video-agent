# 选题记录 · Skill 日报 第 11 期（2026-12-08）

## 数据来源

1. **`python gh-daily/fetch.py --pool-limit 30 --repos 6`**（2026-12-08 22:0x 实跑；python 出口 IP 仍被判 403，按 12-05 先例用临时运行器**只替换 `fetch.api` 为 curl 传输**，候选池/打分/选题卡逻辑照旧 import 原脚本）。快照 `gh-daily/history/2026-12-08.json`（28 个仓库带实时元数据，基线 12-06）。
2. 选定仓库详情卡按 `fetch.make_card()` 原样补拉（repo 元数据 / `git/trees/HEAD?recursive=1` / readme），落 `gh-daily/candidates/lackeyjb__playwright-skill.json`；完整树 33 项未截断，README 与 SKILL.md / API_REFERENCE.md / run.js / helpers.js / package.json / plugin.json 存 `cache/ghq/ep11/`（API 配额 60/60 耗尽后，文件改走 `cdn.jsdelivr.net` 同源镜像取回，内容与仓库一致）。

## 当日 TOP 15 与排除理由

| 排名 | 分数 | 仓库 | 处置 |
|---|---|---|---|
| 1 | 284.7 | obra/superpowers | 已发（ep01） |
| 2 | 265.2 | nextlevelbuilder/ui-ux-pro-max-skill | 已发（ep04） |
| 3 | 259.8 | tt-a1i/archify | 已发（ep03） |
| 4 | 245.7 | coreyhaines31/marketingskills | 素材已被 ep05 占用（该期 dropped） |
| 5 | 198.6 | AgriciDaniel/claude-seo | 已发（ep06） |
| 6 | 186.9 | google/skills | 官方合集，无单一能力可讲（延续 12-01 判据） |
| 7 | 174.2 | zarazhangrui/frontend-slides | 已发（ep08） |
| 8 | 165.5 | yusufkaraaslan/Skill_Seekers | 已发（ep09） |
| 9 | 149.3 | expo/skills | **受众错位**：面向 Expo / React Native 移动开发者，本号观众没有这个人设 |
| 10 | 147.1 | NVIDIA/skills | **受众错位**：硬件与推理平台向，普通开发者装不上用不到 |
| 11 | **140.7** | **lackeyjb/playwright-skill** | **选定** |
| 12 | 134.0 | czlonkowski/n8n-skills | 备选；需先装 n8n-mcp 服务，安装门槛高于本期场景 |
| 13 | 127.2 | PleasePrompto/notebooklm-skill | 备选；依赖 Google NotebookLM 账号，国内可用性差 |
| 14 | 113.1 | AvdLee/SwiftUI-Agent-Skill | 受众错位（iOS 开发） |
| 15 | 109.3 | conorluddy/ios-simulator-skill | 受众错位（iOS 开发） |

## 选定

| 项 | 值 |
|---|---|
| repo | **lackeyjb/playwright-skill**（技能名 `playwright-skill`） |
| 分数 / 当日排名 | 140.7 / 第 11（前 10 名 7 个已发、2 个受众错位、1 个官方合集） |
| star / fork | **3,354** / 265（2026-12-08 实拉；基线 12-06 为 3,344，日增 +10） |
| 语言 / 许可 | JavaScript · MIT |
| 创建 / 最后 push | 2025-10-19 / 2026-12-01 |
| 版本 | SKILL.md frontmatter `version: 5.0.0`；仓库 Releases 9 个，最新 v5.0.0 |
| 规模 | `git/trees?recursive=1` 共 **33 项**（未截断）：`.github` 9 / `skills/` 9（技能本体 7 + 两层目录）/ `tests` 7 / `.claude-plugin` 3 / 顶层文件 5（`.gitignore` `CHANGELOG` `CONTRIBUTING` `LICENSE` `README`） |
| 核心文件 | `SKILL.md` 215 行（163 loc / 7.56 KB）、`run.js` 96 行（88 loc / 3.6 KB）、`API_REFERENCE.md` 16.5 KB、`lib/helpers.js` 6 个函数 |
| 安装 | `npx skills add lackeyjb/playwright-skill --skill playwright-skill --global --yes` + 技能目录内 `npm run setup`；或 Claude Code plugin marketplace；需 Node 20+ |
| 依赖 | Playwright + Chromium（`npm run setup` 自动装） |

**选它的理由**

1. **痛点是一个动作，不是一种概念**。PLAN.md 3.5 要求痛点型钩子落到"具体动作场景"——"AI 写出来的浏览器脚本跑不起来 / 你只能自己一个个点网页"，这件事本号观众（用 Claude Code、Cursor 写东西的人）昨天大概率亲手做过。
2. **成品可以第一拍就演**。cheat-lessons 2026-12-06 那条最硬：副线留存全崩在拍 1–2（2 秒退出 76.4%、人均 4s），处方是"先演用它干成了什么，仓库名压到拍 3 之后"。这个仓库的成品天然是**浏览器自己动起来**（打开 → 填表 → 提交 → 截图），是这条线里少有的"不用解释就能看懂"的画面。
3. **有可指向的物件**。TK 维要"能直接打开 / 复制的东西"：一个仓库页、一条安装命令、一个 `run.js` 入口。不是泛工具名。
4. **能做出真实判断，不是吹**。README 自己写明与微软官方 `playwright-cli`、`playwright-mcp` 的分工（"code-first" 才是它），片子里给"该用 / 别用"就有了真依据，也顺带解释了"为什么不直接用官方那个"。
5. **素材可得且可核**。仓库页 / 技能目录 / SKILL.md / run.js 四个页面全部真截；`SKILL.md` 行数与体积、`run.js` 行数都写在页面上，不用二次推断。

**为什么不是 czlonkowski/n8n-skills（6,761★，分更高）**：它要求先装 `n8n-mcp` 这个 MCP 服务，再加一个 n8n 实例，链路三步；本期要考的核心（"AI 的手能不能落地"）在 playwright-skill 上两步就能演示完，观众当晚可复现。star 少一半但**可搬运度**高一档。
