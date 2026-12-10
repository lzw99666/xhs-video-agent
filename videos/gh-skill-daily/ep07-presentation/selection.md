# 选题记录 · Skill 日报 第 7 期（2026-12-02）

数据来源：`python gh-daily/fetch.py --pool-limit 30 --repos 6`（2026-12-02 19:34 实跑；快照 `gh-daily/history/2026-12-02.json`，基线 12-01，29 个仓库全部拉到实时 star）。结构树、README 与 SKILL.md 因 fetch.py 的 `top_paths` 只存字符串序前 60 项（本仓库前 60 项全被 `docs/images` 占满），按 ep06 先例用 `api.github.com` 对选定仓库单独补拉完整树（3,497 个 blob，未截断）与 3 份 SKILL.md，落在 `cache/ghq/ep07/`。

## 选定

| 项 | 值 |
|---|---|
| repo | **K-Dense-AI/scientific-agent-skills**（原名 `K-Dense-AI/claude-scientific-skills`，仓库已改名，旧地址 301 到新名） |
| score | 195.8（当日第 5；前 4 名 ui-ux / archify / claude-seo / marketingskills 均已发过） |
| star | **59,266** · 今日 **+135** · fork 5,161 |
| license / 语言 | MIT · Python |
| 创建 / 最后 push | 2025-10-19 / 2026-11-30 |
| 规模 | **3,497 个文件**（full tree 实测，未截断）：`skills/` 2,025 个文件 / **177 个技能目录** · `tests/` 370 个文件 · `docs/` 362 个文件 |
| 本体 | 177 个 sub-skill，分 20 类；README 自述覆盖 100+ 科研数据库、70+ Python 包、9 个科研平台集成 |
| 版本 | v2.72.0；arXiv:2609.00065 |
| 安装 | `npx skills add K-Dense-AI/scientific-agent-skills`（或 `gh skill install ...`），支持 Claude Code / Cursor / Codex / Gemini CLI / Antigravity |

**选它的理由**

1. **痛点落在观众已有的场景**（`cheat-lessons.md` 专题线教训）：只要用 AI 写过课程论文、开题报告或综述，就遇过"引用看起来像真的、一查不是那篇"。这比 ep03 的"接手陌生代码库"宽得多，比 ep06 的"做站"也不窄——学生群体就在这个场景里。
2. **它不是"提示词合集"，有可点数的工程物**：177 个技能目录各一份 `SKILL.md`；带脚本的技能在 `tests/` 下有对应测试；每个技能写明 `version` / `last-reviewed` / `allowed-tools` / 依赖域名。这些都能在画面上一项项指出来，不需要抽象形容。
3. **三个可验证的具体技能**：`citation-management` 写明查 OpenAlex / PubMed / Google Scholar、从 CrossRef / arXiv / DataCite 提元数据、核验后输出 BibTeX，并把 7 个数据源域名写进 `compatibility`；`database-lookup` 列 80 个库、要求"可复现检索 + 出处"；`statistical-analysis` 先查假设、算效应量，且自己写"数值检查不等于假设成立"。三拍各有硬内容，不是空喊。
4. **有诚实的边界**：README 专门写了安全免责声明，明说"别一次全装"、社区贡献审核有限、建议用扫描器先扫。这给"谁别装 / 别装全套"一章提供了真实依据，不是我的判断。
5. **合规安全**：正文只写仓库全名，不出现任何链接；作者官网、BYOK 产品、赞助与 webinar 全部不进文案。

## 排除

| repo | 当日分 / 排名 | 排除理由 |
|---|---|---|
| nextlevelbuilder/ui-ux-pro-max-skill | 264.9 / 1 | 第 4 期已发 |
| tt-a1i/archify | 238.7 / 2 | 第 3 期已发 |
| AgriciDaniel/claude-seo | 217.6 / 3 | 第 6 期已发（且 24h 分发异常，待人工核实，不重复同类） |
| coreyhaines31/marketingskills | 212.0 / 4 | 第 5 期已发 |
| obra/superpowers | 183.0 / 6 | 第 1 期已发 |
| google/skills | 178.8 / 7 | 分数低于选定项；内容是 Google Cloud 插件集，受众落在"用 GCP 的开发者"，与本号"AI 工具学习者"基线错位；且今日详情未拉，素材需再补 |
| zarazhangrui/frontend-slides | 160.9 / 9 | 分数更低；"AI 做幻灯片"与第 4 期设计主题重叠，且仓库最后 push 停在 2026-06-23，缺"最近还在更新"的信号 |

## 素材清单

| 文件 | 来源 | 采集 |
|---|---|---|
| `assets/repo-page.png`（工程内裁为 `repo-crop.png`） | `github.com/K-Dense-AI/claude-scientific-skills` 深色仓库页实截（含 59.3k star / 顶层目录 / About 简介） | 2026-12-02 |
| `assets/skills-dir.png`（工程内裁为 `tree-crop.png`，滚动到 `citation-management` 行） | 同仓库 `/tree/main/skills` 实截（177 个技能目录同屏，含 citation-management） | 2026-12-02 |
| `assets/citation-skill.png` | `skills/citation-management/SKILL.md` 实截（frontmatter + "Critical for maintaining citation accuracy" 段） | 2026-12-02 |
| `assets/og-cover.png` | 仓库官方 OG 封面（opengraph.githubassets.com） | 2026-12-02 |

无降级：3 张 github.com 实截 + 1 张官方 OG，未伪造界面。
