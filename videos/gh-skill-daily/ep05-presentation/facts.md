# facts.md · Skill 日报第 5 期 · coreyhaines31/marketingskills

> gh-daily 线：选题与数据层由 `gh-daily/fetch.py` 选题卡承担，本文档只补齐「信源 / 关键数据 / 视觉映射 / 教学设计」，不做二次取材。
> 采集时间：2026-11-13 21:30–21:45（CST）

## 一、信源清单

| # | 来源 | 取用方式 | 采集日期 | 用于 |
|---|---|---|---|---|
| S1 | 仓库 `README.md` @main（25,222 字） | `api.github.com/repos/.../contents` + base64 解码 | 2026-11-13 | 技能数量与清单、product-marketing 作为底座、安装四法、v2.0 重命名与合并、tools 集成层 |
| S2 | 仓库 `evals/triggers/README.md`（5,734 字）+ `evals/triggers/` 目录 + `skills/cro/SKILL.md`（6,811 字） | 同上 + Playwright 实截两个页面 | 2026-11-13 | 出题方式（直接/间接/擦边）、判分六种结果、评测成绩表、跑动噪声、成本、frontmatter 的 description 写法 |
| S3 | `gh-daily/candidates/coreyhaines31__marketingskills.json`（fetch.py 实拉） | GitHub API 实时 star 快照，与 2026-11-10 基线对比 | 2026-11-13 | 60,073 ★ / Δ+540 / fork 8,777 / MIT / JavaScript / created 2026-01-15 / pushed 2026-11-11 / score 250.8 |
| S4 | `api.github.com/repos/.../contents/skills`（53 项） | 直接读目录列表 | 2026-11-13 | 53 个技能目录名（ab-testing … video），结构树章的规模证据 |

交叉核对：S1 的 Available Skills 表逐行与 S4 的 53 个目录同名同数；S2 的题库规模（159 / 106）与 README 里"每技能 2–3 条 + 非营销题"的口径一致；S3 的 star 数与仓库页截图右上角 `Star 60.1k` 一致。
**未采信**：README 里的合作伙伴（Converly / Ploy / AIsa / Omnia / Livestorm）与作者自己的付费服务（Conversion Factory / Swipe Files / Magister / AI Marketing Training）——商业内容不进文案，截图裁切时刻意避开。

## 二、关键数据（逐条带出处）

| 数字 | 含义 | 出处 |
|---|---|---|
| 60,073 | star（2026-11-13 实时） | S3 |
| +540 | 相对 2026-11-10 快照的增量（三日） | S3 |
| 8,777 | fork | S3 |
| 53 | `skills/` 下的技能目录数 | S4 |
| 10 | 顶层目录数（`.agents` `.claude-plugin` `.codex-plugin` `.github` `docs` `evals` `scripts` `skills` `tests` `tools`） | S4 + top_paths |
| 159 | `prompts.json` 题量（每技能 3 条：直接 / 间接 / 擦边，另加 12 条非营销题） | S2 |
| 106 | 每份 `heldout*.json` 题量（每技能 2 条 + 8 条非营销题） | S2 |
| 4 | heldout 份数（heldout / heldout2 / heldout3 / heldout4，judgement 与 advice 交替） | S2 |
| 6 | 判分结果种类：pass / wrong-skill / other-skill / no-trigger / false-trigger / error | S2 |
| 96.2% → 98.7% → 100% | `prompts.json` 单包成绩（Before 2.14.3 → 2.14.3 → 2.14.8） | S2（Results 表） |
| 94.3% → 96.9% → 98.7% | `prompts.json` 加装 90 个其它技能后的成绩 | S2 |
| **58.5% / 62.3% → 96.2% / 97.2%** | heldout3（判断类问法）加装 90 个其它技能后，改描述前 → 改描述后 | S2 |
| 73.6% → 87.7% | heldout3 单包成绩（2.14.3 → 2.14.8） | S2 |
| 80.2% / 84.0% / 87.7% | 同一批 106 题、同一拥挤条件重跑三次的成绩（噪声） | S2 |
| ~7% | 装 90 个技能后，判断类问法仍被"不用技能直接答"的比例 | S2 |
| ~$0.05 | 每条 prompt 在 Sonnet 上的成本 | S2 |
| 2.14.9 | README 记录的当前版本成绩所属版本 | S2 |
| `product-marketing` | 底座技能：其它每个技能动手前先读 `.agents/product-marketing.md` | S1 / S2（cro 的 Initial Assessment 段） |
| 500 | 描述字符数上限（do / questions / situations / rule / 邻居技能） | S2 |

## 三、视觉比喻映射

| 抽象概念 | 画面落点 |
|---|---|
| 「技能没被翻开」 | 一排技能卡片，只有一张亮起，其余灰掉（拍 1） |
| 「说明书」 | 真实 `cro/SKILL.md` 页：frontmatter 里那句 `When the user wants…`（拍 7） |
| 「考卷」 | 真实 `evals/triggers` 目录页：README + 四份 heldout（拍 8） |
| 「三题一组：直接 / 间接 / 擦边」 | 三行题目卡，第三行标红（拍 9） |
| 「抢错技能」 | 两道题各自指向不同技能，箭头交错（拍 10） |
| 「六种判分」 | 六枚结果 chip，三种绿三种红（拍 11） |
| 「装 90 个技能后掉到五成八」 | 数据条 58.5% vs 97.2%，中间一条断裂线（拍 12） |
| 「同一批题重跑 80 / 84 / 88」 | 三根不等高的柱子 + 真实结果表截图（拍 12） |

## 四、教学设计

1. **教学目标**：看完能说出「技能没被用上，问题不在模型能力，在触发条件」；当天能给自己的 skill 写一句 `当用户想要……时` 的开头，并补一道擦边反例。
2. **观众前置假设**：用过 Claude Code / Cursor / Codex 之类带 skill 的 AI 工具，知道"装一个技能就是放一个 md 文件进去"；**不假设**懂 frontmatter、near-miss、A/B、heldout——这些要么换中文说（"擦边题""留出来不看的题库"），要么出现即解释。
3. **例子的完整上下文**：repo 是 Corey Haines 给"技术型营销人和创始人"写的技能集合（README 原文：technical marketers and founders），53 个技能覆盖 SEO / CRO / 文案 / 定价 / 上线。评测是作者自己在 `evals/triggers/README.md` 里公布的，跑法是 headless Claude Code + 只留 Skill 工具 + 关掉用户与本机设置，判"模型第一个调用的技能对不对"。成绩表按版本列（Before 2.14.3 / 2.14.3 / 2.14.8 / 2.14.9），两个条件（单包 / 加装 90 个其它技能），所以"掉到五成八"是**同一批题在两个条件下的对比**，不是跨时间对比。
4. **体验翻译**：58.5% 不是一个抽象百分比，是"十道该翻技能的题，有六道它就凭印象答了"；97.2% 是"十道里有九道半翻对了"。80/84/88 是"同一份卷子考三次，分数能差八分"——所以看到"我们提升了 5%"这种话，得先问跑了几次。
5. **结尾落点**：可执行动作 = 给自己的技能写一句「当用户想要……时」的开头 + 补一道最容易混的擦边反例；钩子回收 = 回到拍 1 那个"它一次都没翻"的场景，结论是"它不是不会，是没人告诉它什么时候该翻"。
6. **论证链 / 叙事弧**：它没翻技能 → 因为技能是被"什么时候用我"这句话挑出来的 → 这个仓库把 53 份说明书写成了"当用户想要…" → 但它更狠的地方是配了考卷 → 怎么出题（直接/间接/擦边）→ 怎么判（六种结果）→ 考出来的真事（装 90 个技能掉到五成八）→ 连分数本身都会飘 → 你该不该装 → 今天能抄的那一句。每一章都在回答上一章逼出来的下一个问题（"为什么挑了错"→"怎么知道挑错"→"测出来又能怎样"）。

## 五、实证清单

不适用：本片口播无第一人称经历表述（无「我试过 / 我实测 / 我踩过」），所有数字均标注为仓库自述或实时抓取。
