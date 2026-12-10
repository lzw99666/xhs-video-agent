# 选题记录 · Skill 日报 第 6 期（2026-12-01）

数据来源：`python gh-daily/fetch.py --pool-limit 30 --repos 6`（2026-12-01 17:26 实跑）。
该次运行在**详情阶段**撞上未认证 API 配额（60 次/小时，快照阶段 29 个仓库已全部拉完并写入 `history/2026-12-01.json`，详情卡阶段中断）。
因此本期评分按 fetch.py **同一公式**用同一份快照（`2026-12-01.json`）对基线（`2026-11-13.json`）离线复算，口径一致、数字同源；选定仓库的详情（路径树 / README / 元数据）在配额恢复后按仓库单独补拉并落 `cache/ghq/`。

## 选定

| 项 | 值 |
|---|---|
| repo | **AgriciDaniel/claude-seo** |
| score | 239.8（当日第 7；前 6 名 5 个已占用、1 个受众错位） |
| star | 33,743 · 基线 11-13 为 28,897 → **18 天 +4,846**（日均 ≈269，非已发仓库中最高） |
| fork | 4,060 |
| license / 语言 | MIT · Python |
| 创建 / 最后 push | 2026-02-07 / 2026-12-01（今天） |
| 规模 | 633 个文件（`git/trees?recursive=1` 实测，未截断）：`tests/` 206 · `skills/` 174 · `extensions/` 90 · `scripts/` 72 · `agents/` 20 · `docs/` 9 |
| 本体 | 29 个 sub-skill + 20 个专家 agent，最多 18 个 agent 并行跑一次审计 |
| 命令 | 30 条，分 6 组（审计 / 技术 / 内容 / 结构化数据与 AI 搜索 / 本地与电商 / 扩展） |
| 安装 | `/plugin marketplace add AgriciDaniel/claude-seo` → `/plugin install claude-seo@agricidaniel-claude-seo` → `/seo setup`（需 Claude Code ≥ 1.0.33） |

**选它的理由**

1. **开场能落在观众已有的场景**（`cheat-lessons.md` 专题线教训）：用 AI 做过页面的人，几乎都遇到过"上线两周，搜索引擎一条都没收"。这不是"接手陌生代码库"那种少数场景，是"我昨天刚用 AI 做完一个页面"这种普遍场景。
2. **有一个可核实的对照物**：仓库自报自家站点 12 周拿到 **10.8K 次点击 / 324K 次曝光**，移动端 PageSpeed **99 分**，并给出可截图的 Search Console 与 PageSpeed 图（官方 README 资产）。这是全片最硬的一帧，不是"感觉变好了"。
3. **它交的东西能被看见**：README 直接贴了一份真实的 schema 审计报告开头——`JSON-LD 3 块`、`Schema 类型 Organization/WebSite/SoftwareApplication`、`Critical 2 / Warnings 5 / Passed 18`、总评 `B+`，还写明具体硬伤是什么（创始人在页面上，但 schema 里只有一个）。等级 + 具体条目，画面能落。
4. **工程厚度可验证**：633 个文件里 206 个是 `tests/`，徽章标 4,773 项测试通过，`pyproject.toml` + `uv.lock` + 独立 Python 运行时（`/seo setup` 自建环境）。它不是一堆提示词，是有回归测试的软件。
5. **合规安全**：正文只写仓库全名，不出现任何链接；README 里的 **AI Marketing Hub Pro 付费社群**、Pricing 对比表、YouTube 合集一律不进文案（第六节红线）。

## 排除

| repo | score | 排除原因 |
|---|---|---|
| obra/superpowers | 282.2（第 1） | **已发过**（第 1 期），不得重复 |
| nextlevelbuilder/ui-ux-pro-max-skill | 264.0（第 2） | **已发过**（第 4 期），不得重复 |
| tt-a1i/archify | 259.3（第 3） | **已发过**（第 3 期），不得重复 |
| K-Dense-AI/claude-scientific-skills | 251.4（第 4） | **受众错位**：177 个技能全部面向科研（生物/化学/临床/材料），本号观众是"非科班自学 AI"的人，没有湿实验室场景；第 4 期选题记录已记过同一理由。留作后续若做"Cursor 也能用的技能标准"专题时再议 |
| coreyhaines31/marketingskills | 249.1（第 5） | **素材已占用**：第 5 期（`ep05-presentation`）已生产成片，同一仓库不作二遍 |
| google/skills | 241.1（第 6） | **合集无单一能力**：Google 官方产品技能合集（Gemini API / Firebase / Maps…），单条视频讲不出"它替你干了哪件具体活"；第 4 期已记过同一理由 |
| zarazhangrui/frontend-slides | 220.7（第 8） | **形态重复**：与第 3 期 archify 同为"由内容生成版面"，且仓库 2026-06-23 之后无 push |
| NVIDIA/skills（185.3）及以下 | — | 分数与增速双低（Δ<300），且多为单产品官方技能包，撑不满 8 章 |

## 素材清单（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` | `github.com/AgriciDaniel/claude-seo` 深色仓库页（Playwright 实截，含 Star 33.7k / Fork 4.0k / 顶层目录 / MIT） | 2026-12-01 | 2 |
| `assets/skills-dir.png` | `github.com/AgriciDaniel/claude-seo/tree/main/skills` 实截（29 个 `seo-*` 技能目录同屏） | 2026-12-01 | 6 |
| `assets/schema-report.png` | `github.com/AgriciDaniel/claude-seo/blob/main/README.md` 的「See a real report」段实截（JSON-LD 3 块 / Critical 2 / Passed 18 / B+） | 2026-12-01 | 10 |
| `assets/agents-dir.png` | `github.com/AgriciDaniel/claude-seo/tree/main/agents` 实截（20 个 `seo-*.md` 专家文件） | 2026-12-01 | 8 |

**降级**：无。4 张均为真实 github.com 页面截图，未使用 OG 封面兜底，未伪造任何界面。
**口径**：星数 / fork / 文件数 / 测试数均为 2026-12-01 实时值（API 或页面自述）；10.8K 点击与 PageSpeed 99 为**仓库自述**（自家站点），文案里须写明"它自己公布"，不称第三方基准。
