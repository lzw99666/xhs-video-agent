# 选题记录 · Skill 日报 第 3 期（2026-11-07）

数据来源：`python gh-daily/fetch.py --pool-limit 30 --repos 6`（2026-11-07 10:35 实跑，star 数实时拉取，非二手）

## 选定

| 项 | 值 |
|---|---|
| repo | **tt-a1i/archify** |
| score | 258.2（当日第 3） |
| star | 94,218 · 今日 **+12,362** · fork 6,417 |
| license | Apache-2.0 · JavaScript |
| 创建 / 最后 push | 2026-04-15 / 2026-11-07（今天） |
| 版本 | v3.2.0（2026-10-18） |
| 安装量 | 130K+（仓库 README 徽章，skills.sh） |

**选它的理由**

1. **痛点可一句话说清**：接手陌生代码库 / 给非技术同事讲系统 —— 图上最耗时的活。PLAN.md 3.5 定的痛点型钩子正好对得上。
2. **产出物本身就是画面**：它生成的就是图（架构 / 时序 / 数据流…），视频里能直接铺真实产物，不需要我用抽象图形假装演示。仓库 `docs/assets/` 有 10+ 张 checked-in 的效果图可作素材。
3. **有可验证的工程细节**：typed JSON IR + 校验链 + 失败给修复收据（README "The engineering behind the experience" 段），够撑"技能①②③"三拍，不是空喊。
4. **增速在榜上前列**：日增 12,362，仅次于 superpowers / ui-ux-pro-max，高于 marketingskills 等；10 个月到 9.4 万 star 的曲线有话题性。
5. **合规安全**：正文只需要仓库名，不需要任何链接；README 里的赞助商/第三方服务不进入文案。

## 排除

| repo | score | 排除原因 |
|---|---|---|
| obra/superpowers | 280.7（第 1） | **已发过**（第 1 期），backlog notes 明令不得重复 |
| nextlevelbuilder/ui-ux-pro-max-skill | 262.3（第 2） | "设计智能"是软能力，画面上无法证明它做对了什么；对比之下 archify 的产出是可截图的实物。留作后续期号候选 |
| coreyhaines31/marketingskills | 251.3（第 4） | 受众窄（营销岗），与本号"AI 工具/编程"人群错位 |
| K-Dense-AI/claude-scientific-skills | 247.5（第 5） | 科研向，8.3 万字 README 但视频里能讲的只有"能查文献"，信息密度撑不住 150s |
| google/skills | 239.0（第 6） | 官方合集型，没有单一可演示能力，容易变成念目录 |

## 素材清单（画面真实图像，逐张登记）

| 文件 | 来源 | 取用日期 | 用拍 |
|---|---|---|---|
| `assets/repo-page.png` | `gh-daily/shot.py tt-a1i/archify` 真截图（github.com 深色页，3200×1800） | 2026-11-07 | 拍 2 / 拍 11 |
| `assets/archify-readme-hero.png` | 仓库 `docs/assets/archify-readme-hero.png` @main | 2026-11-07 | 拍 3 |
| `assets/archify-demo-route.png` | 仓库 `docs/assets/archify-demo-route.png` @main | 2026-11-07 | 拍 9（路径追踪） |
| `assets/archify-architecture.png` | 仓库 `docs/assets/archify-architecture.png` @main | 2026-11-07 | 拍 6 |
| `assets/archify-sequence.png` | 仓库 `docs/assets/archify-sequence.png` @main | 2026-11-07 | 拍 10 |
| `assets/explainer-p99-zh.png` | 仓库 `docs/assets/explainer-p99-zh.png` @main | 2026-11-07 | 拍 10（explainer） |
| `assets/architecture-delta-proof.jpg` | 仓库 `docs/assets/architecture-delta-proof.jpg` @main | 2026-11-07 | 拍 7（校验/对比） |

降级说明：无。仓库页截图成功（`NO_TREE_ELEMENT` 只表示页面没有可抓的结构树面板，不影响页首截图），7 张真实图像全部到手，未使用 OG 封面兜底。

## 结构树数据源

`top_paths`（fetch.py 抓取，400 项截断存储）+ `git/trees?recursive=1` 复核：150 个目录 / 1189 个文件，**未截断**。顶层 15 个目录：`.agents` `.github` `archify` `benchmarks` `community` `docs` `examples` `experiments` `integrations` `journal` `scripts` `test` `tools` `viewer` `website`。口播点 3 个：`archify/`（引擎本体）、`integrations/`（别的 agent 怎么接）、`experiments/`（作者在试什么）。
