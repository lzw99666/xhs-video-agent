# 选题记录 · Skill 日报 第 8 期（2026-12-04）

数据来源：**复用已有候选池**——`gh-daily/candidates/` 现有 9 张选题卡（fetch.py 2026-12-03 抓取，star 实时值），本期**未重跑 fetch.py**（简报明确要求）。仓库页 / 目录页 / SKILL.md 截图于 2026-12-04 用 `shot.py` 与 Playwright 现场实截；README 与 SKILL.md 正文经 `api.github.com` 逐份取回（2026-12-04）。

## 选定

| 项 | 值 |
|---|---|
| repo | **zarazhangrui/frontend-slides** |
| score | 170.6（9 张卡里第 9，理由见下） |
| star | **32,162**（12-03 抓取）/ 页面读数 **33.7k · 2.6k fork**（12-04 实截） |
| delta | 169（12-03 单日） |
| license / 语言 | MIT · JavaScript |
| 创建 / 最后 push | 2026-01-28 / 2026-06-23 |
| 规模 | 顶层 **4 目录 + 8 文件**；`bold-template-pack/templates/` 下 **34 套**风格，每套 `design.md` + `preview.md` |
| 本体 | 12 套内置预设（4 深 / 4 浅 / 4 特型）+ 34 套 bold 模板；产出是**单文件 HTML**（内联 CSS/JS，零依赖） |
| 安装 | Claude Code：`/plugin marketplace add` + `/plugin install frontend-slides@frontend-slides` |

**选它的理由**

1. **痛点落在观众已有的场景**（`cheat-lessons.md` 2026-11-10 专线教训）：「让 AI 做一页汇报 / 组会 PPT，出来白底紫渐变、一眼 AI 做的」。比 ep03「接手陌生代码库」、ep06「做个网站」都宽——学生、产品、运营，只要交过一次 deck 就中过。这一条是本期的**第一判据**，优先于分数。
2. **它有一个能演出来的机制**：不问"你想要什么风格"，直接**生成 3 张首页样片**让你指（README「Show, don't tell」+ SKILL.md Phase 2 Step 2.0 硬规定）。这是全片可画面化的一帧：三张样片并排、你选一张。
3. **反 AI 味的禁项是仓库自己写的**：SKILL.md「Avoid generic AI-generated aesthetics」明列紫渐变白底、Inter/Roboto/Arial、圆角卡片加彩色左边框，还自曝模型会收敛到 Space Grotesk 要求避开。不用我替它总结，画面直接给原文。
4. **有可点数的工程物**：5 条核心原则（零依赖 / 先给看 / 明显不同 / 渐进式披露 / 固定 16:9 不可谈判）、3 张样片的配比规则、34 套模板各两份文件、`scripts/` 下 pptx 提取与 PDF 导出。撑得起结构树 + 技能① ②③ 四拍。
5. **合规安全**：正文只写仓库全名，不出现任何链接；README 里的 YouTube 教程、付费服务一律不进文案。

## 排除

| repo | score | 排除原因 |
|---|---|---|
| obra/superpowers | 280.6（第 1） | **已发过**（第 1 期），不得重复 |
| nextlevelbuilder/ui-ux-pro-max-skill | 265.0（第 2） | **已发过**（第 4 期） |
| tt-a1i/archify | 257.8（第 3） | **已发过**（第 3 期） |
| **google/skills** | 239.5（第 4，**未发过的最高分**） | 分数最高，也确实是官方仓库（23,812★、Apache-2.0），但它是**Google Cloud 的用法合集**：主角技能是 IAM 鉴权、BigQuery、AlloyDB。本号观众多数没有 GCP 账号，开场只能落在"你要配云"这种少数场景——正是 ep03 栽过的坑。它的"合集无单一能力"问题（ep04 排除理由）今天仍然成立，留作后续期号候选 |
| coreyhaines31/marketingskills | 213.0（第 5） | 第 5 期已生产（ep05），因受众错位被置 dropped；素材占位仍在，不重复启用 |
| AgriciDaniel/claude-seo | 211.4（第 6） | **已发过**（第 6 期） |
| K-Dense-AI/claude-scientific-skills | 195.8（第 7） | **已发过**（第 7 期） |
| mattpocock/skills | 186.1（第 8） | **已发过**（第 2 期） |

## 与"按分数取 TOP"的偏差说明

前 8 名里 6 个已发、1 个已弃、1 个（google/skills）受众错位。剩下未发过的只有 `google/skills`（239.5）与 `frontend-slides`（170.6）。我选了分数低的那一个，判据是 PLAN.md 3.5「痛点型钩子必须是一个具体动作场景」+ 11-10 retrofit 的「专题线开场必须落在观众已有的场景」——`frontend-slides` 的场景（下周要交一份 deck）比 `google/skills` 的场景（我要配 Google Cloud IAM）普遍得多。分数的 delta 项只有 169，说明它两个月前就涨完了，本期不是吃"今天爆火"，是吃"长期有用的工具"。
