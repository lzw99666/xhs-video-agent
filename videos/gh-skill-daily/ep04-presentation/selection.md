# 选题记录 · Skill 日报 第 4 期（2026-11-10）

数据来源：`python gh-daily/fetch.py --pool-limit 30 --repos 8`（2026-11-10 21:24 实跑，star 实时拉取，快照落 `gh-daily/history/2026-11-10.json`）

## 选定

| 项 | 值 |
|---|---|
| repo | **nextlevelbuilder/ui-ux-pro-max-skill** |
| score | 264.1（当日第 2） |
| star | 147,621 · 今日 **+1,422** · fork 15,619 |
| license / 语言 | MIT · Python |
| 创建 / 最后 push | 2025-11-30 / 2026-11-10（今天） |
| 仓库规模 | 846 个文件（`git/trees?recursive=1` 实测，未截断） |
| 正文能力 | 192 条行业规则 / 80 种风格（51 个在用）/ 192 套配色 / 74 组字体配对 / 25 种图表 / 22 个技术栈 / 120 条 UX 规范 |

**选它的理由**

1. **痛点落在观众已有的场景里**（`cheat-lessons.md` 最后一行：专题线开场必须落在观众已有的场景）。前一期 archify 讲"接手别人的代码库"，很多人没有这个场景，人均只有 4s。这一次换成"你让 AI 写个页面，出来一眼就是 AI 做的"——只要用过 AI 写前端，都见过。
2. **有可核实的对照物**：仓库 README 提供了同一个后台页面的前后两个版本（`skill-fixture-before.theroost.dev` / `ui-ux-pro-max-after.theroost.dev`），我 2026-11-10 现场截页，两边是同一份数据、同一个页面，只有"写之前查没查规则"这一个变量。这是全片最硬的一帧。
3. **它能被"看见"**：README 的例子里有具体色值（`#E8B4B8` / `#A8D5BA` / `#D4AF37`）和字体名（Cormorant Garamond / Montserrat），还有一份"别做什么"清单（含"AI 紫粉渐变"）。数字与否定项都能落到画面上，不用我编。
4. **数据本身够大**：14.7 万星、日增 1422，增速在榜上仅次于 superpowers 与 archify（两条都已发过）；11 个月做到这个量级，有话题性。
5. **合规安全**：正文只写仓库全名，不出现任何链接；README 里的付费版 / PayPal / 赞助商一律不进文案。

## 排除

| repo | score | 排除原因 |
|---|---|---|
| obra/superpowers | 278.4（第 1） | **已发过**（第 1 期），不得重复 |
| tt-a1i/archify | 258.4（第 3） | **已发过**（第 3 期），不得重复 |
| coreyhaines31/marketingskills | 252.2（第 4） | 受众是营销岗，与本号"AI 工具 / 程序员"人群错位 |
| google/skills | 239.5（第 5） | 官方合集，没有单一可演示能力，容易变成念目录 |
| AgriciDaniel/claude-seo | 230.1（第 6） | 能力垂直（SEO），画面只能停在"能查关键词"，撑不满 150s |
| K-Dense-AI/claude-scientific-skills | 229.5（第 7） | 科研向，8.3 万字 README 里可视频化的只有"能查文献" |
| zarazhangrui/frontend-slides | 170.6（第 8） | 做网页 PPT，与本号近期已发的"AI 做图 / 做表"内容形态重复，且分数与星数都低一档 |

## 素材清单（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/before-dashboard.png` | `https://skill-fixture-before.theroost.dev` Playwright 实截（1280×1600 @1.25，页面标题 "Skill fixture, before"） | 2026-11-10 | 1、13 |
| `assets/after-dashboard.png` | `https://ui-ux-pro-max-after.theroost.dev` Playwright 实截（同上参数，页面标题 "Northline weekly ops, after ui-ux-pro-max"） | 2026-11-10 | 1、9 |
| `assets/repo-page.png` | `python gh-daily/shot.py nextlevelbuilder/ui-ux-pro-max-skill dark`（github.com 深色仓库页，3200×1800） | 2026-11-10 | 3 |
| `assets/styles-csv.png` | `github.com/.../blob/main/src/ui-ux-pro-max/data/styles.csv` 实截（1600×1200 @1.25，含左侧 data 目录 15 个 csv + CSV 表格本体） | 2026-11-10 | 8 |

**降级说明**：无。4 张真实图像全部到位（含 2 张真实 github.com 页面截图），未使用 OG 封面兜底。
**来源口径**：前后对照两页是仓库 README 明确标注的社区贡献案例（"Illustrative, community-contributed example; not an official demo, benchmark or runtime test"），片中以"仓库给的对照案例"表述，不称其为官方基准。

## 结构树数据源

`top_paths`（fetch.py 抓 400 项截断存储）+ `git/trees?recursive=1` 复核：**846 个文件，未截断**。顶层：`.claude`(307) `cli`(288) `src`(110) `gallery`(40) `stack`(35) `scripts`(13) `.github`(12) `docs`(9) `projects`(7) `preview`(2) `screenshots`(2)。
口播点 3 个：`src/ui-ux-pro-max`（数据表 + 检索引擎）、`cli`（安装器，按平台生成文件）、`stack`（示例工程与断点截图）。
