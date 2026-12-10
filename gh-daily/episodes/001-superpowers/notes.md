# 制作备注 · 001-superpowers

> `script.md` 只留口播、`outline.md` 只留开发计划，其余非口播内容全部落在这里。
> 全局硬约束见 `videos/gh-skill-daily/BRIEF.md`（**该文件是唯一事实源，开工前先读**）。

## 数据统计

| 项 | 值 |
| --- | --- |
| 节拍数 | 19 步（6 章：3/4/3/3/3/3） |
| 总可见字符 | 354 |
| 单句长度 | **全部 ≤ 15 字**（小红书基线），最长 15 字 |
| 每步时长 | 3.0 ~ 6.0s（spec 要求 3~10s） |
| 预估总时长 | **75.3s**（目标 60~75s ✓） |
| 平台 | 小红书 3:4 竖版 1080×1440 |
| 音色 / 语速 | `zh-CN-YunxiNeural` · `+8%`（≈4.7 字/秒） |
| AI 味 / 结构词命中 | **0**（脚本 grep 核验） |

各步估时：4.9 / 6.0 / 3.4 / 3.6 / 4.3 / 4.9 / 4.0 / 4.0 / 3.2 / 5.5 / 3.4 / 3.4 / 3.4 / 3.0 / 3.2 / 3.4 / 3.0 / 3.2 / 5.5 = 75.3s

## 仓库元数据（API 实时 2026-10-10 · 出处 `candidates/obra__superpowers.json`）

| 项 | 值 |
| --- | --- |
| 全名 | `obra/superpowers` |
| star / fork | **297,073** / **26,523** |
| 主语言 / 协议 | Shell / MIT |
| 创建 / 推送 | 2025-10-09 / 2026-10-10 |
| 简介 | An agentic skills framework & software development methodology that works. |
| topics | ai / brainstorming / coding / obra / sdlc / skills / subagent-driven-development / superpowers |

**派生事实**：满一年；日均 ≈ 814 star；fork:star ≈ 1:11。
（日均814 未进口播，放在第 1 章数据卡作画面信息 —— 口播省 9 字）

## README 行号索引（**引用前必须按此回溯，勿凭记忆**）

| 行 | 内容 | 已核验 |
| --- | --- | --- |
| L10-L25 | 16 个受支持工具（Claude Code … Muse） | ✓ 实测 L10=Claude Code、L25=Muse |
| L42 | 计划粒度金句 + YAGNI/DRY | ✓ |
| L44 | 自主运行 couple hours | ✓ |
| L65 | 安装命令 `/plugin install superpowers@claude-plugins-official` | ✓ |
| L306 | 说一句 `Let's make a react todo list` 即触发 brainstorming | ✓ |
| L310 | brainstorming 先问清你要什么 | ✓ |
| L314 | writing-plans：任务粒度 2-5 分钟 | ✓ |
| L316 | 每任务派新 subagent + review | ✓ |
| L318 | TDD RED-GREEN-REFACTOR，删掉测试前写的代码 | ✓ |
| L320 | review 按 severity 分级，Critical 阻断 | ✓ |
| L361 | two-stage review（spec compliance → code quality） | ✓ |

## 已定稿决策

| 项 | 结论 | 出处 |
| --- | --- | --- |
| 钩子风格 | **痛点型**（戳具体动作场景），禁止反差/收益型 | `PLAN.md` §3.5 |
| 场景与句式 | **每期都要换**，不许固化为模板 | 用户 2026-10-10 22:37 补充 |
| 期号 | 保留，每期固定片头 `Skill 日报 · 第 N 期`（约 2s） | `PLAN.md` §3.5 |
| 项目名 | 用英文 Superpowers | 用户拍板 |
| 国产工具 | **必须提及** Kimi Code / Qwen Code | 用户拍板 |
| 平台 | 只投小红书 → 3:4 竖版 | 用户拍板 |

## Star 数处理

口播念「二十九万七千」（精确到千位），**画面数据卡打精确值 `297,073`**。
理由：`SCRIPT-STYLE` 原则 6 要求核心冲击数字保留，但六位数念出来超过 15 字且 TTS 生硬，
故取「口播取整到千位 + 画面给原值」组合。

## 发布注意

- 小红书禁止站外导流：不得出现链接 / 二维码 / 水印
- 仓库名口播提及 OK，封面与正文不贴 URL
- **发布前必须人工确认文案与标签**（沿用 redbook skill 硬规则）
