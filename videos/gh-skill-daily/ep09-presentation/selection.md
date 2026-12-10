# 选题记录 · Skill 日报 第 9 期（2026-12-05 补发 12-04 副线）

数据来源：`python gh-daily/fetch.py --pool-limit 30 --repos 6`（2026-12-05 12:01 跑，快照 `history/2026-12-05.json`，28 个仓库带实时元数据）。候选卡追加抓了 `lackeyjb/playwright-skill` / `PleasePrompto/notebooklm-skill` / `czlonkowski/n8n-skills` / `expo/skills` / `yusufkaraaslan/Skill_Seekers` 五张（同一 `make_card` 实现，未改工具链）。
> 环境注记：本机 python 的出口 IP 已耗尽 GitHub 匿名额度（403），curl 出口正常；本次用临时运行器把 fetch.py 的**传输层**换成 curl，候选池 / 打分 / 选题卡逻辑全部原样复用，未改仓库里的脚本。

## 选定

| 项 | 值 |
|---|---|
| repo | **yusufkaraaslan/Skill_Seekers** |
| score | 158.8（今日第 8，未发过的第 2 高分） |
| star | **15,409**（12-05 抓取）/ 页面读数 **15.4k · 1.6k fork · 937 commits**（12-05 实截） |
| delta | +4（对比 12-03 快照） |
| license / 语言 | MIT · Python 3.10+ |
| 创建 / 最后 push | 2025-10-17 / 2026-11-27 |
| 版本 | v3.11.0（36 个 release） |
| 规模 | `git/trees?recursive=1` 共 **3,320 项**：docs 2,245 / tests 384 / src 375 / ui 105 / examples 69 / configs 12 |
| 本体 | 把 18 种来源（文档站 / GitHub / PDF / Word / PPT / 视频 / Notion / Confluence…）抓成结构化 references + SKILL.md，再一次导出 22 种目标；自带 40 个 MCP 工具、19 种客户端安装 |
| 安装 | `pip install skill-seekers` → `skill-seekers create <源>` → `skill-seekers package output/<名> --target claude` |

**选它的理由**

1. **开场落在观众已有场景**：每个人都被 AI "读"过文档——把 PDF 丢进去，它答得顺，页码和条款是编的（`cheat-lessons.md` 2026-11-10 专线教训：专题线开场必须落在观众已有的场景）。比 ep03「接手陌生代码库」、ep07「科研技能」都宽。
2. **它有一个能一眼看懂的机制**：不是"让 AI 记住更多"，而是**先给资料编一本目录**（拆成 references 文件 + 一份 SKILL.md 索引），AI 先看目录再翻页。一句话可复述，画面也好演（书 → 目录 → 翻到某页）。
3. **数字够硬且都可溯源**：3,320 项文件；docs 2,245（含 `zh-CN` 中文整目录）；18 种来源 / 22 种目标 / 19 种客户端 / 40 个 MCP 工具 / 3,900+ 测试 / 12 份 config 预设。结构树那一章不缺料。
4. **有"反常识"的第二层**：`--index` 用 SQLite 全文索引让 AI 先搜关键词再读文件——省的不是 token，是"读偏"的概率。这一层能把片子的落点从"多抓点资料"抬到"先定位再读"。
5. **合规安全**：正文只写仓库全名 `Skill_Seekers`，不出现链接；README 里的赞助商、付费咨询一律不进文案。

## 排除

| repo | score / star | 排除原因 |
|---|---|---|
| obra/superpowers | 279.1 / 332.9k | **已发**（第 1 期） |
| nextlevelbuilder/ui-ux-pro-max-skill | 265.0 / 158.8k | **已发**（第 4 期） |
| tt-a1i/archify | 259.4 / 103.4k | **已发**（第 3 期） |
| coreyhaines31/marketingskills | 215.9 / 64.4k | 第 5 期已生产（ep05）后按受众错位 dropped，不重复启用 |
| AgriciDaniel/claude-seo | 205.2 / 34.7k | **已发**（第 6 期） |
| google/skills | 176.3 / 25.6k | 未发，但主角是 GCP 的 IAM / BigQuery / AlloyDB——观众多数没有 GCP 账号，开场只能落在"你要配云"，与 ep03 栽过的坑同类 |
| zarazhangrui/frontend-slides | 168.7 / 33.8k | **已发**（第 8 期） |
| PleasePrompto/notebooklm-skill | — / 7.8k | 仓库 **2026-09 已归档、明确不再维护**；推荐一个停更项目，等于让观众装一个随时会坏的东西 |
| czlonkowski/n8n-skills | — / 6.8k | 需要先有 n8n 实例 + n8n-mcp 服务，开场只能落在"你在用 n8n"，受众窄于本期选题 |
| lackeyjb/playwright-skill | — / 3.3k | 场景（让 AI 写自动化脚本）够具体，但 README 自己把"简单浏览"分流给 playwright-cli / playwright-mcp，只保留"要留一个可重跑的脚本"这一层——受众是测试/开发，窄；留作后续期号 |
| expo/skills | — / 4.3k | 只服务 React Native / Expo 项目 |
| NVIDIA/skills | — / 4.3k | 需 NVIDIA 生态软硬件，受众窄 |
| AvdLee/SwiftUI-Agent-Skill | — / 4.0k | 只服务 SwiftUI 开发者 |

## 与"按分数取 TOP"的偏差说明

前 7 名里 6 个已发/已弃，剩 `google/skills` 受众错位（理由同上）。本期选的是第 8 名 `Skill_Seekers`——它比 `google/skills` 低 17.5 分，但**痛点场景更普遍**（"AI 读我的文档"vs"我要配 Google Cloud"），且结构树 / 来源种类 / 导出目标三类硬料都齐，撑得起 8 章。delta 只有 +4，说明它不是今天爆火，是长期有用的工具——与本号「一次啃一口」的定位一致，片子不吹"今天暴涨"。
