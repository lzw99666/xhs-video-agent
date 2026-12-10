# 选题记录 · Skill 日报 第 10 期（2026-12-06）

## 数据来源（两段，都可复算）

1. **`python gh-daily/fetch.py --pool-limit 30 --repos 6`**（2026-12-06 22:00 实跑，快照 `gh-daily/history/2026-12-06.json`，29 个仓库带实时元数据，基线 12-05）。输出今日 TOP 15 —— **前 15 名全部已发过或已按受众排除**（见下表），该次运行结束时 API 剩余额度 27 次。
2. **候选池补探（无 API 配额）**：池内 327 个未抓过的仓库按名字序分三批扫 `github.com/<repo>` 页面里的 `"stargazerCount"` 字段（2026-12-06 22:2x～22:45，脚本 `cache/ghq/probe_stars.py`，探测 126 个、成功 119 个）。目的是在 fetch.py 的 30 名配额窗口之外找**未发过的**候选。
3. 选定仓库的**详情卡**按 fetch.py 的 `make_card` 原样补拉（`api.github.com`，3 次调用：repo 元数据 / `git/trees/HEAD?recursive=1` / readme），落 `gh-daily/candidates/HUANGCHIHHUNGLeo__claude-real-video.json`，并用 `api.github.com` 单独存了完整树（216 项，未截断）与 README 全文。

> 口径说明：本次没有改工具链，也没有改打分公式；补探只解决「TOP 15 全撞已发」这个配额窗口问题，成本 0 API（HTML 页面读 star 计数）。分数列对补探仓库记为 `—`（未进 fetch.py 的评分窗口，不伪造 score）。

## 选定

| 项 | 值 |
|---|---|
| repo | **HUANGCHIHHUNGLeo/claude-real-video**（短名 `crv`） |
| star / fork | **2,375** / 212（2026-12-06 22:40 实拉） |
| 语言 / 许可 | Python · MIT |
| 创建 / 最后 push | 2026-06-30 / 2026-12-04 |
| 版本 | PyPI `claude-real-video` **0.10.8**（46 个 release，`pypi.org/pypi/claude-real-video/json` 实查） |
| 规模 | `git/trees?recursive=1` 共 **216 项**，未截断 |
| 本体 | 把视频拆成「画面变了的那些帧」+ 带时间戳的字幕，交给任意 LLM；全部在本机跑，不需要 API key；另有 `crv-ask` 跨视频检索与 MCP server |
| 安装 | `pip install "claude-real-video[whisper]"`（+ 本机 ffmpeg）→ `crv "<url>"` |

## 选它的理由

1. **开场落在观众昨天亲手做过的事**：「把视频链接丢给 AI，问它讲了什么」——Claude 直接说不支持视频，ChatGPT 是读字幕不看画面。这不是概念场景，是每个人试过一次的动作（`cheat-lessons.md` 2026-12-06 副线动作：过程片，先演成品，仓库名压到拍 3 之后）。
2. **有一个能一眼复述的机制**：不是「每秒截一张」，是**画面变了才截、重复的删掉**。一句话可演：58 秒的片子固定 1fps 要 58 帧，它只留 26 帧，再压成 3 张九宫格（README 原文数字）。
3. **成品是可见的文件夹**：`crv-out/` 里 `frames/*.jpg` + `frames.json`（每帧时间戳）+ `transcript.txt` + `MANIFEST.txt`——过程片要的「成品/前后对比」有实物，不是一句「它能理解视频」。
4. **数字够硬且都可溯源**：216 项文件 / 46 个 release / v0.10.8 / 3 张联系表 / 3 秒场景阈值 0.30 / `--fps-floor 1.0` / 去重窗口 4 帧 / 55 秒处的对比表 6 行。结构树那一章不缺料（`src/`、`benchmark/`、`docs/`、`.claude-plugin/`）。
5. **合规安全**：正文只写仓库名 `claude-real-video`，不出现链接、不提付费版价格与商店名（只说「免费版只让 AI 看见，想让它分析镜头语言作者另有付费版」）；不写任何「我实测」。

## 排除

| repo | star（2026-12-06） | 排除原因 |
|---|---|---|
| obra/superpowers | 333,642 | **已发**（第 1 期） |
| nextlevelbuilder/ui-ux-pro-max-skill | 159,715 | **已发**（第 4 期） |
| tt-a1i/archify | 104,252 | **已发**（第 3 期） |
| coreyhaines31/marketingskills | 64,682 | 第 5 期已生产、11-13 dropped，不重复启用 |
| K-Dense-AI/claude-scientific-skills | 59,722 | **已发**（第 7 期，仓库已改名 scientific-agent-skills） |
| AgriciDaniel/claude-seo | 34,878 | **已发**（第 6 期） |
| zarazhangrui/frontend-slides | 33,895 | **已发**（第 8 期） |
| google/skills | 25,661 | 合集，主角是 GCP IAM / BigQuery，观众多数无 GCP 账号（第 9 期同判） |
| yusufkaraaslan/Skill_Seekers | 15,416 | **已发**（第 9 期） |
| PleasePrompto/notebooklm-skill | 7,807 | 仓库 2026-09 已归档，不再维护 |
| czlonkowski/n8n-skills | 6,765 | 需先有 n8n 实例 + n8n-mcp 服务，受众窄 |
| NVIDIA/skills · expo/skills · AvdLee/SwiftUI-Agent-Skill | 4,361 / 4,304 / 3,956 | 分别绑 NVIDIA 生态 / React Native / SwiftUI，受众窄 |
| lackeyjb/playwright-skill | 3,344 | 受众是测试/开发，第 9 期已判「留作后续期号」 |
| Leonxlnx/taste-skill | **126,257** | 补探发现的最大未发仓库，但作用域与**第 4 期 ui-ux-pro-max**（AI 前端 / 设计智能）重叠，同一账号 6 期内重复题材 |
| blader/humanizer | **77,580** | 「删掉 AI 写的痕迹」——与第 11 篇常规片（2026-11-06「AI 味删不掉，问题不在词」）的结论正面相撞，同号短期自相矛盾 |
| cloudflare/security-audit-skill | 82,677 | 多阶段安全审计，受众是后端/安全工程；且与「AI 看/读」类观众群错位 |
| browser-use/browser-use | 122,870 | 是浏览器 Agent 框架而非 skill，装起来要起服务，开场只能落「你要写自动化」 |
| Egonex-AI/Understand-Anything | 95,604 | 代码 → 教学图，与**第 3 期 archify**（一句话画架构图）同形态，重复 |
| Panniantong/Agent-Reach | 117,540 | 场景够普遍，但本体是「让 Agent 读 X / Reddit / 小红书」——在小红书站内推荐抓取小红书内容，踩站内合规红线，不碰 |
| ScrapeCreators/social-media-research-skills | 8,910 | 必须配付费 API key（`SCRAPECREATORS_API_KEY`）才能跑，装了用不了 |
| deusyu/translate-book | 2,537 | 整本书双语 EPUB，成品很实，但受众是「读原版书的人」，窄于本期 |
| dmoshehun-prog/learn-from-materials · bevibing/tutor-skills | 1,572 / 1,446 | 与第 9 期 Skill_Seekers（资料 → 技能库）同为「喂文档」，7 天内重复 |

## 与「按分数取 TOP」的偏差说明

本期**没有用当日 TOP 15 的任何一条**：15 名里 9 个已发、4 个受众或形态错位、2 个停更/需外部服务（有重叠）。按打分公式继续往前排也只有已发仓库，所以用无配额的 HTML 探测扩了一个窗口，从 126 个未抓过的候选里按「场景普遍度 × 成品可见度」挑，最后选了 star 只有 2,375 的第 10 期。

小仓库不是缺点：第 9 期 Skill_Seekers（15,416 星）证明「长期有用但不爆火」的工具也能撑起 8 章；本期数字更小，但机制更具体（58 帧 → 26 帧 → 3 张联系表），更适合「先演成品」的过程片。片子不吹「今天暴涨」——它今天没有 Δstar（不在 12-05 快照里）。
