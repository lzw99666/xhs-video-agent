# facts.md · Skill 日报第 4 期 · nextlevelbuilder/ui-ux-pro-max-skill

> gh-daily 线：选题与数据层由 `gh-daily/fetch.py` 选题卡承担，本文档只补齐「信源 / 关键数据 / 视觉映射 / 教学设计」，不做二次取材。
> 采集时间：2026-11-10 21:24–21:35（CST）

## 一、信源清单

| # | 来源 | 取用方式 | 采集日期 | 用于 |
|---|---|---|---|---|
| S1 | 仓库 `README.md` @main（40,433 字，英文主文档） | `api.github.com/repos/.../readme` + base64 解码 | 2026-11-10 | 能力规模、v2 设计系统流程、安装方式、美容 SPA 示例、反模式清单、交付前检查项 |
| S2 | 仓库 `src/ui-ux-pro-max/data/` 目录（13 个 csv）与 `styles.csv` blob 页（90 行 / 149 KB） | `git/trees?recursive=1`（846 文件，未截断）+ Playwright 实截 blob 页 | 2026-11-10 | 结构树章、「表的本体」画面 |
| S3 | `gh-daily/candidates/nextlevelbuilder__ui-ux-pro-max-skill.json`（fetch.py 实拉） | GitHub API 实时 star 快照 | 2026-11-10 | 147,621 ★ / Δ+1,422 / fork 15,619 / MIT / Python / created 2025-11-30 / pushed 2026-11-10 / score 264.1 |
| S4 | `skill-fixture-before.theroost.dev` 与 `ui-ux-pro-max-after.theroost.dev` | Playwright 实截（1280×1600 @1.25） | 2026-11-10 | 拍 1 前后对照。README 原文标注为社区贡献示意案例（"Illustrative, community-contributed example; not an official demo, benchmark, or runtime test"）；after 页自述 "styled only by the design system ui-ux-pro-max generated" |

交叉核对：S1 的徽章（192 reasoning rules / 80 searchable UI styles）与正文数字一致；S2 的目录结构与 S1「Contributing」段的 `src/ui-ux-pro-max/` 描述一致；S3 的 star 数与仓库页截图（S4 之外单独 shot.py 采集）一致。
**未采信**：官网 `uupm.cc` 的计数器（57 风格 / 95 配色 / 56 字体 / 8 技术栈）与 README v2 数字（80 / 192 / 74 / 22）不一致，判定为旧版站点，全片不引用该组数字，也不使用其截图。

## 二、关键数据（逐条带出处）

| 数字 | 含义 | 出处 |
|---|---|---|
| 147,621 | star（2026-11-10 实时） | S3 |
| +1,422 | 今日新增 star（与 11-07 快照对比） | S3 |
| 15,619 | fork | S3 |
| 846 | 仓库文件数（tree 未截断） | S2 |
| 12 | 顶层目录/文件项（`.claude` `cli` `src` `gallery` `stack` `scripts` `.github` `docs` `projects` `preview` `screenshots` + 根文件） | S2 |
| 13 | `data/` 下 csv 数量 | S2 |
| 192 | 行业推理规则数（v2） | S1 |
| 80（51 在用） | 可检索 UI 风格数 | S1 |
| 192 | 配色方案数 | S1 |
| 74 | 字体配对数 | S1 |
| 25 | 图表类型 | S1 |
| 22 | 支持的技术栈 | S1 |
| 120 | UX 规范条数 | S1 |
| 5 | 设计系统生成时的并行检索路数（产品类型 / 风格 / 配色 / 落地页结构 / 字体配对） | S1 |
| 4.5:1 | 正文对比度下限 | S1（Pre-delivery checklist） |
| `#E8B4B8` / `#A8D5BA` / `#D4AF37` | 美容 SPA 示例的主色 / 辅色 / CTA 色 | S1（v2 示例输出） |
| `Cormorant Garamond` / `Montserrat` | 该示例的字体配对 | S1 |

## 三、视觉比喻映射

| 抽象概念 | 画面落点 |
|---|---|
| 「AI 没审美」 | 同一后台页的两个真实版本并排（拍 1），差异是可见的 |
| 「一张表」 | 四宫格 192/80/192/74 + 真实 CSV 表格（拍 2、拍 8） |
| 「五路并查」 | 五节点竖排管道汇入一个「设计系统」节点（拍 4） |
| 「否定项 / 禁区」 | 三枚红卡 + 三行行业（拍 10） |
| 「换肤不动结构」 | 四步管道：读变量 → 换色板 → 逐组件 → 验深色（拍 12） |

## 四、教学设计

1. **教学目标**：看完能说出「AI 写 UI 一眼假」的原因，并在自己的项目里加一句"写 UI 之前先出设计系统"，知道装法是 `npm i -g ui-ux-pro-max-cli` + `uipro init --ai <工具名>`。
2. **观众前置假设**：用 AI（Claude Code / Cursor / Trae 之类）写过前端或后台页；知道 npm 装包是什么；**不假设**懂 BM25、设计 token、无障碍规范——这些一律不出现在口播里或即说即解释（"颜色变量"）。
3. **例子的完整上下文**：美容 SPA 示例取自 README 的 v2 输出样张，是作者为演示「设计系统生成」而给的虚构业务；前后对照的两个页面是社区贡献的真实页面（同一份 Northline 运营数据、同一个页面结构），变量只有一个：有没有用这套规则重绘。
4. **体验翻译**：观众应当"看见"差别——不是听懂 192 这个数字，而是能指出右图里筛选条、状态色、金额列的对齐比左图好。
5. **结尾落点**：可执行动作 = 在那份给 AI 看的项目说明书里加一句「写 UI 之前先出设计系统」；钩子回收 = 回到开头两张图，结论是"差的不是模型，是查没查表"。
6. **论证链 / 叙事弧**：一眼假 → 差一张表 → 表是什么 → 它怎么查 → 装上看结构 → 表长什么样 → 第一件事出系统 → 最有用的是否定项 → 第二件交付前检查 → 第三件救老项目 → 你该不该装 → 今天做什么。每章都在回答上一章逼出来的下一个问题（"凭什么信"→"怎么用"→"用在哪"）。

## 五、实证清单

不适用：本片口播无第一人称经历表述（无「我试过 / 我实测 / 我踩过」），所有数字均标注为仓库自述或实时抓取。
