# facts.md · 调研卡（gh-skill-daily/ep06 · AgriciDaniel/claude-seo）

> 调研日期：2026-12-01。素材以**公网**为主，≥2 个独立来源、其中 ≥1 个公网官方文档，已逐条交叉。
> 本线（`line: 专题-skill日报`）按规程豁免"本地资料取材约束"，但**不豁免多源交叉**：仓库自述的数字一律标"仓库自述"，机制部分用 Google 官方文档与 sitemaps.org 协议兜底。

## 一、信源清单

| # | 来源 | 类型 | 采集日期 | 用途 |
|---|---|---|---|---|
| S1 | `github.com/AgriciDaniel/claude-seo`（仓库页 + README，Playwright 实截） | 一手（项目本体） | 2026-12-01 | 仓库规模、命令、安装步骤、自述成绩、schema 报告样例 |
| S2 | `api.github.com/repos/AgriciDaniel/claude-seo` + `git/trees?recursive=1` | 一手（API 实测） | 2026-12-01 | star 33,743 / fork 4,060 / MIT / 633 个文件 / 目录分布 |
| S3 | Google Search Central ·「Intro to structured data」`developers.google.com/search/docs/appearance/structured-data/intro-structured-data` | 公网官方文档 | 2026-12-01 | 结构化数据的定义、机器怎么用、JSON-LD 为推荐格式、案例 CTR 提升 |
| S4 | sitemaps.org ·「Sitemap protocol」`www.sitemaps.org/protocol.html` | 公网官方协议 | 2026-12-01 | sitemap 是给爬虫看的页面清单；robots.txt 管"不要收什么"；`Sitemap:` 声明行 |
| S5 | `gh-daily/history/2026-12-01.json` + `2026-11-13.json`（fetch.py 快照） | 一手（本项目工具链） | 2026-12-01 | 当日候选排名与 Δstar（基线 11-13） |

## 二、关键数据（带出处）

| 事实 | 数值 | 出处 |
|---|---|---|
| 仓库 star / fork | **33,743 ★ / 4,060 fork** | S2（API，2026-12-01） |
| 18 天增长 | 基线 11-13 为 28,897 ★ → **+4,846**（日均 ≈269） | S5 两期快照相减 |
| license / 语言 / 创建 | MIT / Python / 2026-02-07；最后 push 2026-12-01 | S2 |
| 文件总数 | **633**（未截断）；`tests/` 206 · `skills/` 174 · `extensions/` 90 · `scripts/` 72 · `agents/` 20 · `docs/` 9 | S2 |
| 本体规模 | **29 个 sub-skill**（`skills/seo*` 29 个目录）+ **20 个专家 agent**（`agents/seo-*.md` 20 个），一次审计最多 **18 个 agent 并行** | S1 / S2 |
| 命令数 | 30 条，分 6 组（审计与规划 / 技术 SEO / 内容与 E-E-A-T / 结构化数据与 AI 搜索 / 本地与电商 / 扩展） | S1 |
| 单次审计耗时 | **10 到 15 分钟**（仓库自述） | S1 |
| 安装 | `/plugin marketplace add AgriciDaniel/claude-seo` → `/plugin install claude-seo@agricidaniel-claude-seo` → `/seo setup`；需 Claude Code ≥ 1.0.33 | S1 |
| 测试 | 徽章 `tests 4,773 passing`；`tests/` 目录 206 个文件 | S1 / S2 |
| 自述成绩（**仓库自述，非第三方**） | 自家站点头 12 周：Search Console **10.8K 点击 / 324K 曝光 / CTR 3.3% / 平均排名 21.4**；移动 PageSpeed **99** | S1（README「Real results」段，实截 `assets/section-Realresults.png`） |
| schema 报告样例（**仓库自述**） | JSON-LD 3 块 · Schema 类型 Organization/WebSite/SoftwareApplication · **Critical 2 · Warnings 5 · Passed 18** · 总评 **B+**；硬伤 = 创始人在页面上、schema 的 `founder` 只写了一人 | S1（`assets/schema-report.png`） |
| 结构化数据的定义 | "a standardized format for providing information about a page and classifying the page content"（页面信息的标准化描述格式） | S3 |
| Google 怎么用 | 用它理解页面、生成富结果；推荐 **JSON-LD**；三种格式效力相同（Microdata / RDFa / JSON-LD） | S3 |
| 结构化数据的效果（Google 官方案例） | Rotten Tomatoes 加标记后 CTR **+25%**；Nestlé 富结果页 CTR 高出 **82%** | S3 |
| 硬约束 | 结构化数据只能描述**页面上用户看得见**的内容，不许为空页凑标记 | S3 |
| sitemap 是什么 | 给**爬虫**看的页面清单（loc / lastmod / changefreq / priority），单文件 ≤50,000 条、≤50MB | S4 |
| sitemap 与 robots | 互补：sitemap 说"想被收录什么"，robots.txt 说"不要收录什么"；`Sitemap:` 行可写在 robots.txt 里 | S4 |

## 三、抽象概念 → 视觉比喻映射

| 抽象概念 | 比喻 / 画面 | 落点 |
|---|---|---|
| 页面有两个读者 | 同一张页面劈成两栏：左边人眼看到的标题与按钮，右边机器读到的标签清单 | 拍 3 |
| AI 只交前半份 | 两栏里右栏是空的 / 灰的，左边满 | 拍 4 |
| 结构化数据 | 贴在页面上的"成分表"：这页是什么、写的是谁、属于哪个站 | 拍 3 / 拍 10 |
| 29 个 sub-skill | 29 行检查单，一行一项（技术 / 内容 / 结构化数据 / 站点地图 / AI 搜索…） | 拍 7 |
| 18 个 agent 并行 | 20 个专家头像格子，18 个同时亮 | 拍 8 |
| 排序过的修复单 | 不是红色警告墙，是按优先级排的表，每行带"依据 / 依赖 / 怎么验证" | 拍 9 |
| B+ 总评 | 报告卡：三块 JSON-LD / 硬伤 2 / 通过 18 / B+ | 拍 10 |

## 四、教学设计

**① 教学目标**
看完能说出"页面搜不到"多半不是内容问题而是标签缺了，并且知道三件当天能做的事：跑一次 `/seo audit`、补结构化数据、补站点地图与 canonical。

**② 观众前置假设**
- 知道 Claude Code 是什么、装过或见过 skill / plugin（本号受众基线）。
- **不假设**知道 SEO 术语：结构化数据、sitemap、canonical 三个词都按"首现即解释"处理，解释原料只用观众此刻已有的东西（"标签""页面清单""正式地址"）。
- 不假设有自己的站：用"你用 AI 做过页面吗"这个更宽的场景开门。

**③ 每个例子的完整上下文**
- **例子 A（B+ 报告）**：来自仓库 README「See a real report」段，对象是作者自家的 `rankenstein.pro/about` 页。为什么是它：这是全片唯一一处把"机器看到什么"具体到字段的地方——页面上写着两位创始人，schema 的 `founder` 只有一位。观众能立刻理解"人看得见 ≠ 机器读得到"。
- **例子 B（10.8K 点击）**：同一个作者自家站点 `claude-seo.md`，头 12 周 Search Console 数据。为什么是它：仓库里唯一一份带日期的真实后台截图（2026-03-23 → 06-12），能当"这个流程跑完长什么样"的参照。**边界**：自述成绩、单站点、无对照，不能当因果证据，口播必须说"它自己公布"。
- **不采用的例子**：README 里的 agency 报价对比（$106,500）——那是营销数字，且会把话题带向"省钱"，与本片"机器读不读得懂"的主线无关。

**④ 体验翻译**
- 633 个文件 → "不是一堆提示词，是有 206 份测试的软件"（感受：这东西有人维护）。
- 29 个技能 → "二十九项检查，一项一个目录"（感受：不是玄学，是清单）。
- 10–15 分钟 → "泡杯茶的工夫"（感受：不用请顾问）。
- B+ → "六十分是及格，它是 B+：地基在，洞也明确"（感受：不是满分吹牛）。

**⑤ 结尾落点（可执行建议）**
- 可执行：今晚先做一件事——跑一次 `/seo audit <网址>`，让报告把缺的列出来；再按单补三样：结构化数据（JSON-LD）、站点地图、canonical（正式地址只认一个）。
- 钩子回收句：「搜不到不是内容差，是标签缺了」——直接回收拍 1 的"上线三周搜不到"。

**⑥ 论证链 / 叙事弧（一句话锁死）**
**AI 只交了给人看的那一半 → 机器读的是标签那一半 → 所以搜不到 → 有仓库把标签那半做成 29 项检查 → 它怎么跑 → 它交的是排序修复单（B+ 硬伤具体到字段）→ 它自己公布的成绩 → 谁该装谁别装 → 今晚先诊断、再补三样。**
逐章承接：what 承接"为什么搜不到"；install 承接"那我怎么装上它"；tree 承接"装完它凭什么"；skill1 承接"它凭什么"→"它怎么跑"；skill23 承接"跑完给我什么"；foryou 承接"这东西对我有没有用"；verdict 回收拍 1 并给出动作。
