# 候选池 · ep04 常规线选题（line: 常规 · 全跑 cheat 选题层）

> 本文件由 cheat-recommend / cheat-trends 规程维护（ep04 自主选题记录）。
> 沿用根 `candidates.md` 的 v0 等权评分；本篇为常规线第 2 篇（ep03 取 tier1 Token）。

## 选题层执行记录（2026-10-13）

### cheat-trends 状态（透明缺口）
- `.cheat-state.json` 的 `enabled_trend_sources = ["manual-paste"]`，**无任何外部热点 adapter**（aihot/weibo/zhihu/trendradar 均未配置）。
- 无人值守模式下无人工可粘贴 URL → `manual-paste` 无法注入新素材。
- 结论：**本期不新增 trends 条目**，候选池维持 ep03 建好的 5 条（manual 来源已存在、未过期）。该缺口如实记录，不伪造热点。

### cheat-recommend（buffer 颜色覆盖）
- buffer 颜色：🔵→🟢 之间（ep03 刚发，未拍未发积压；`target_publish_cadence_days=2`，本篇即下一个发布）。按 stable+experimental 策略推 ≥2，但本期只需 1 篇。
- 过滤已发：Token（`tok-7a3c9e1b2f04`，ep03 已发，从池排除）。
- 已发 5 篇去重：Superpowers / mattpocock skills（副线）/ Personal Agent ×2（主线旧作）/ Token（常规线首篇）。

### 推荐排序（剩余候选）
| # | 候选 | tier | composite | 维度 | 备注 |
|---|---|---|---|---|---|
| 1（稳分） | **Prompt 设计的 3 个坑** | tier2 | 8.57 | ER4 HP5 QL5 NA5 AB4 SR3 SAT4 | **本次采用** |
| 2（备选稳分） | 第一个 Agent Loop 跑通 | tier3 | 8.29 | ER4 HP4 QL5 NA5 AB4 SR4 SAT3 | 需改写为「看懂」非「跑通」 |
| 3 | Temperature 调温度 | tier3 | 7.71 | ER5 HP4 QL3 NA4 AB4 SR3 SAT4 | QL 偏薄，长尾备选 |
| 4 | 上下文窗口到底装多少 | tier3 | 7.43 | ER4 HP4 QL4 NA4 AB4 SR3 SAT3 | 与 Token 重叠高，留续作 |

## 采用选题决策：Prompt 设计的 3 个坑

- **id**: `pmt-4d8e2a6c9b71`（沿用根 candidates.md 条目）
- **来源**：account.md 真实学习进度 —— Stage 2 Prompt 设计（练习 1-3 + 小项目完成），**真实学过，无编造**。
- **人设对齐**：主线 AI·Agent 学习笔记（约 60%），与已发副线 Skill 日报 / 旧作 Personal Agent 不撞车。
- **不重复**：已发 5 篇均不含「Prompt 设计」主题。
- **校准多样性**：相比 ep03 Token（NA4/SAT3），本篇 NA5/SAT4/AB4，维度组合不同，给 rubric 新信息量。
- **real 痛点**：非科班自学最容易踩的 Prompt 坑，真诚学习者人设强契合。
- **选题结论**：采用 **Prompt 设计的 3 个坑** 作为 ep04 主题。
