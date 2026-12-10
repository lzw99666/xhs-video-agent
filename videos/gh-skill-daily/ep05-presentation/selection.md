# 选题记录 · Skill 日报 第 5 期（2026-11-13）

数据来源：`python gh-daily/fetch.py --pool-limit 30 --repos 6`（2026-11-13 21:30 实跑，star 实时拉取，快照落 `gh-daily/history/2026-11-13.json`）

## 选定

| 项 | 值 |
|---|---|
| repo | **coreyhaines31/marketingskills** |
| score | 250.8（当日第 4，前 3 名均已发过） |
| star | 60,073 · 三日 **+540** · fork 8,777 |
| license / 语言 | MIT · JavaScript |
| 创建 / 最后 push | 2026-01-15 / 2026-11-11 |
| 规模 | 53 个技能目录（`api/contents/skills` 实测 53 项）；顶层 10 个目录/文件 |
| 评测层 | `evals/triggers`：`prompts.json` 159 条 + 四份 `heldout*.json`（各 106 条）+ `scripts/trigger-eval.mjs` |
| 安装 | `npx skills add coreyhaines31/marketingskills`（`-a claude-code` 显式指定宿主） |

**选它的理由**

1. **前 3 名全部已发，且本期能换一个角度进场**。第 4 期排除 marketingskills 的理由是"受众是营销岗，与本号人群错位"。这句话今天仍然成立——所以本期不讲营销技巧，讲**它解决的那个工程问题**：技能装多了，AI 该在什么时候翻开哪一份？这个问题的受众是所有人（写过 skill、或者装过一堆 skill 的人），不是营销岗。
2. **有一个反直觉的硬数据**：仓库自己公布的评测表里，判断类问法在"只有本包"时 73.6%，**装了 90 个别的技能一起考，掉到 58.5% / 62.3%**；改完描述才回到 96.2% / 97.2%。"技能越多越乱"是能被验证的，不是感觉。
3. **它把评测当一等公民**：`evals/triggers` 与 `skills/` 平级，README 里写明白每技能三道题（直接 / 间接 / 擦边）、四份 heldout 轮流留出来不读，还自己承认同一批题重跑三次是 80.2% / 84.0% / 87.7%。**敢公布噪声的项目少见**，这是本期最值得讲的一句。
4. **可截图的东西足够多**：仓库页（顶层目录 + 60.1k star）、`skills/cro/SKILL.md`（frontmatter 的 `description: When the user wants…`）、`evals/triggers` 目录页（README 与五份题库同屏）、评测结果表（改了哪版、涨了多少）。
5. **合规安全**：正文只写仓库全名，不出现任何链接；README 与 `tools/` 里的合作方、付费服务、培训课一律不进文案。

## 排除

| repo | score | 排除原因 |
|---|---|---|
| obra/superpowers | 276.0（第 1） | **已发过**（第 1 期） |
| nextlevelbuilder/ui-ux-pro-max-skill | 261.8（第 2） | **已发过**（第 4 期） |
| tt-a1i/archify | 258.5（第 3） | **已发过**（第 3 期） |
| AgriciDaniel/claude-seo | 236.2（第 5） | 能力垂直在 SEO；第 4 期已判"画面只能停在能查关键词，撑不满 150s"，本期仍成立。且它与本期同为"技能包 + 评测"结构，数据层没有反直觉点 |
| K-Dense-AI/claude-scientific-skills | 225.2（第 6） | 科研向；8.3 万字 README 里可视频化的只有"能查文献"，与本号人群距离最远 |
| google/skills | 211.2（第 7） | 官方合集，无单一可演示能力，容易变成念目录 |
| zarazhangrui/frontend-slides | 164.6（第 8） | 分数与星数都低一档，且"AI 做网页 PPT"与本号 11-08 的截图篇形态重叠 |

## 素材清单（真实图像，逐张登记）

| 文件 | 来源 | 采集日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` | `python gh-daily/shot.py coreyhaines31/marketingskills dark`（github.com 深色仓库页，3200×1800，含 60.1k star / Fork 8.8k / 顶层目录 / topics / MIT） | 2026-11-13 | 2 |
| `assets/cro-skill-md.png` | `github.com/coreyhaines31/marketingskills/blob/main/skills/cro/SKILL.md` Playwright 实截（1600×1200 @2x，含左侧 53 个技能目录 + frontmatter 的 description 全文 + Initial Assessment 段） | 2026-11-13 | 7 |
| `assets/triggers-dir.png` | `github.com/coreyhaines31/marketingskills/tree/main/evals/triggers` Playwright 实截（同参数，含 README.md / heldout1-4.json / prompts.json 与 README 的 Files 段） | 2026-11-13 | 8 |
| `assets/triggers-noise.png` | `github.com/coreyhaines31/marketingskills/blob/main/evals/triggers/README.md` 实截（滚动至 1500px，含 Results 表全表 + 跑动噪声段 + "约 7% 判断类仍不触发"段） | 2026-11-13 | 12 |

**降级说明**：无。4 张真实图像全部到位，其中 3 张为真实 github.com 页面截图（1 张仓库首页 + 2 张文件/目录页），未使用 OG 封面兜底。
**口径**：评测数字全部为仓库 `evals/triggers/README.md` 自述（Sonnet，2026-11-09 跑动），片中不称其为"第三方基准"，注释行标注来源与采集日期。

## 结构树数据源

`top_paths`（fetch.py 抓 400 项截断存储）+ `api/contents/skills`（53 项，2026-11-13 实拉）。顶层 10 项：`.agents` `.claude-plugin` `.codex-plugin` `.github` `docs` `evals` `scripts` `skills` `tests` `tools` + 根文件（AGENTS.md / CLAUDE.md / README.md / VERSIONS.md / partners.json / validate-skills.sh）。
口播点 3 个：`skills/`（53 份说明书）、`evals/triggers/`（题库与判分脚本）、`tools/`（把营销账号接进来的集成层）。
