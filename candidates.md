# 候选池（candidates.md）

> 由 cheat-trends / cheat-seed 维护。本次为 **line: 常规** 首篇自主选题——无人工对话（无人值守），
> 按 cheat 规程由 CLI 自主从 `account.md` 真实学习进度（Stage 1/2 已完成）派生候选，粗打分（v0 等权），登记入池。
> 评分输入 = 各候选的 snapshot_text（即下方「选题构思」）。
> 去重：与 `predictions/*.md` 交叉比对，本批 5 条均未见发布记录。

## 选题依据（自主决策记录）

- **人设对齐（2026-10-18 修订）**：`account.md` 定位「真诚学习者 / 非科班自学 AI / 中国地质大学」——这是**叙事人设**（视角与语气），**不是取材约束**；主线=AI·Agent 学习笔记（约 60%）。
- **不重复**：已发 4 篇 = 主线 Personal Agent ×2 + 副线 GitHub Skill 日报 ×2。本篇走**主线学习笔记**，主题不撞车。
- **取材红线（2026-10-18 修订）**：**不限定本地学过的内容**——主题可取自公网（官方文档 / 公开教程 / 论文）；候选素材须**公网优先 + 强制多源交叉**（≥2 个独立来源、其中 ≥1 个公网）。保留红线：**不得编造个人经历与实测数据**（不得声称「我做过 / 我实测过 / 我踩过坑」，除非确实做过）；引用他人材料**必须注明来源**。
- **冷启动取样策略**（rubric v0 zero 版）：主动拉开维度组合，优先 AB 普世、ER 顿悟、QL 可复用，避开已发稿高度重叠的 SR=5 风口型，给 rubric 多维度信息量。

---

### [tier1] Token 到底是个啥
- **id**: tok-7a3c9e1b2f04
- **source**: pool:autonomous-line-regular
- **snapshot_at**: 2026-10-12
- **category**: 主线·学习笔记·LLM基础
- **composite (v0)**: 8.57 — ER=5 HP=5 QL=5 NA=4 AB=5 SR=3 SAT=3
- **predicted bucket**: 平台通用默认（冷启动无 baseline）
- **note**: 钩子=「你每次调 AI 都在烧 Token 但不知道它长啥样」；QL 强（怎么看 Token 数、怎么省钱）；AB 普世；SR=3 经典基础非风口。最稳的「常规」首篇。
- **选型理由**: 受众最广 + 痛点钩子最锋利 + 可复用命令/技巧最多 → 作为本篇**采用选题**。

### [tier2] Prompt 设计的 3 个坑
- **id**: pmt-4d8e2a6c9b71
- **source**: pool:autonomous-line-regular
- **snapshot_at**: 2026-10-12
- **category**: 主线·学习笔记·Prompt
- **composite (v0)**: 8.57 — ER=4 HP=5 QL=5 NA=5 AB=4 SR=3 SAT=4
- **predicted bucket**: 平台通用默认
- **note**: Stage 2 练习+小项目完成，最「手把手干货」；NA 递进强。备选，待下一篇常规再用。

### [tier2] 第一个 Agent Loop 跑通
- **id**: agt-9f1b3d7e5c20
- **source**: pool:autonomous-line-regular
- **snapshot_at**: 2026-10-12
- **category**: 主线·学习笔记·Agent
- **composite (v0)**: 8.29 — ER=4 HP=4 QL=5 NA=5 AB=4 SR=4 SAT=3
- **note**: Stage 3 代码笔记已生成但**待练习**；为避免编造「我跑通了」，若采用需改写为「看懂 Agent Loop」而非实操，QL/SR 略降。备选。

### [tier3] Temperature 调温度，输出忽灵忽傻
- **id**: tmp-2c6a8f4b1d39
- **source**: pool:autonomous-line-regular
- **snapshot_at**: 2026-10-12
- **category**: 主线·学习笔记·LLM基础
- **composite (v0)**: 7.71 — ER=5 HP=4 QL=3 NA=4 AB=4 SR=3 SAT=4
- **note**: 钩子强（「同一个问题答案忽灵忽傻」），但 QL 偏薄（无可直接复制片段）。长尾备选。

### [tier3] 上下文窗口到底装多少
- **id**: ctx-5e9d1c3a8b62
- **source**: pool:autonomous-line-regular
- **snapshot_at**: 2026-10-12
- **category**: 主线·学习笔记·LLM基础
- **composite (v0)**: 7.43 — ER=4 HP=4 QL=4 NA=4 AB=4 SR=3 SAT=3
- **note**: 与 Token 同属最底层基础，组合高度重叠，留作系列续作而非首篇。

---

## 选用记录（追加于 2026-10-13，ep04 常规线）

- **ep04 采用**：`pmt-4d8e2a6c9b71`（Prompt 设计的 3 个坑，tier2，composite 8.57）。
- **ep03 已发**：`tok-7a3c9e1b2f04`（Token，tier1）—— 常规线首篇，发布于 2026-10-12。
- **trends 缺口**：本期 `enabled_trend_sources=["manual-paste"]` 且仅手动粘贴可用，无人值守无输入，未新增 trends 条目，池维持原 5 条。

---

## 推荐结果（cheat-recommend · 2026-10-17 心跳）

> rubric v0 / buffer 🟢（已发 6 篇，无待拍存货）/ cadence 隔日更。
> 去重：`tok-*`（ep03）、`pmt-*`（ep04）已发布，从池中排除；`tier=skip` 无。
> 剩余候选 3 条按 composite 排序：

📌 第 1 条 — **稳分（采用）**：
**[tier2] [8.29] 第一个 Agent Loop 跑通 → 改写为「Agent Loop 三轮调试复盘」**
- 维度：ER=5 HP=5 QL=4 NA=5 AB=4 SR=4 SAT=4（reframe 后重估：NA 由 5 维持、QL 由 5 降到 4 因无完整可复制项目、SAT 由 3 升 4 因有真实踩坑叙事）
- rationale：唯一一条「有真实失败轨迹 + 有可复用结论」的候选；Agent 是 2026 主线热点（SR=4），且故事性（五圈撞墙）比纯概念讲解更强
- 锚点：ep04（composite 8.29，实绩 待满 24h）同分不同维度——ep04 走「痛点+普适」，本篇走「真实调试+公式」，取样互补
- 风险与处理：原候选要求「跑通」，但 Stage 3 练习未完成 → **改写为「看懂 + 三轮调试」**，只讲已发生的调试记录（`D:\AI_learning\Stage_3\犯错记录_Agent工具设计三轮调试.md`），不宣称跑通完整项目

🧪 第 2 条 — **实验性（备选）**：
**[tier3] [7.71] Temperature 调温度，输出忽灵忽傻**
- 维度：ER=5 HP=4 QL=3 NA=4 AB=4 SR=3 SAT=4
- 测试目标：ER 主导型（强钩子、弱 QL）在常规线的表现，与 ep05 的 QL/NA 型形成对照
- 锚点：ep03（composite 8.57，ER/QL 双强）

（备选 top 3）：
3. **[tier3] [7.43] 上下文窗口到底装多少** —— 与 Token 组合重叠，留作系列续作

- **trends**：`enabled_trend_sources=["manual-paste"]`，无人值守无新输入，本期未新增条目（同 ep04 处置）。
- **采用**：第 1 条，id `agt-9f1b3d7e5c20`，落 `videos/regular-ep05-agentloop/`。⚠️ 2026-10-24 实验品废弃，相关产物已清理。

## 选用记录（追加于 2026-10-17，ep05 常规线）

- **ep05 采用**：`agt-9f1b3d7e5c20`（Agent Loop 三轮调试，tier2，reframe 后 composite 8.29）。
- 素材依据：本地 Stage 3 真实调试记录（2026-10-15/16）+ Anthropic / ReAct / OpenAI 官方文档，无编造。
- 池剩余：`tmp-2c6a8f4b1d39`、`ctx-5e9d1c3a8b62`（+ ep04 备选 `pmt-*` 已用）。

---

## 推荐结果（cheat-recommend · 2026-10-18 心跳 · ep06）

> rubric v0 / buffer 🟢（已出片待发 1 篇 ep05，无长期积压）/ cadence 隔日更。
> 去重：`tok-*`（ep03）、`pmt-*`（ep04）、`agt-*`（ep05，awaiting_publish）已占用，从池中排除；`tier=skip` 无。
> 剩余候选 2 条按 composite 排序：

📌 第 1 条 — **稳分（采用）**：
**[tier3] [7.71→8.43 reframe] Temperature 调温度，输出忽灵忽傻**
- 维度（reframe 后重估）：ER=5 HP=5 QL=4 NA=4 AB=5 SR=3 SAT=4 —— ER/HP 双 5 保持，QL 由 3 升 4（本地笔记含可照抄的场景对照表：JSON/代码/数学 → 低，创意/头脑风暴 → 高），AB 由 4 升 5（「同一个问题两个答案」是所有人都遇到过、但几乎没人知道为什么的日常现象）
- rationale：现象钩子最强（同一提示词、答案时好时坏），且**答案可被一句话解释**（温度改的是概率差距），属于「困惑—解释—可操作」三段闭环；与本号已发的 Token（定义类）、Prompt（方法类）、Agent Loop（调试类）在形态上互补——本篇是**参数机制类**
- 锚点：ep03 Token（composite 8.57 / 3:35 / 24h 浏览 147 赞 3）——同为「LLM 基础概念 + 生活化比喻」路线；ep05（8.29 / 待发）——同为「现象→机制→公式」结构
- 风险与处理：原候选标注 QL 偏薄 → 用本地笔记第 7 节「场景对照表 + 只调一个」补足可操作性；原稿「忽灵忽傻」不严谨 → reframe 为「忽冷忽热」（既贴合 temperature 语义，又避免绝对化表述）

🧪 第 2 条 — **实验性（备选）**：
**[tier3] [7.43] 上下文窗口到底装多少**
- 维度：ER=4 HP=4 QL=4 NA=4 AB=4 SR=3 SAT=3
- 不作为本期：与 ep03 Token 同属「长度/单位」底层，连续两期同一心智模型易审美疲劳（DUPLICATE_CATEGORY_LOOKBACK 未过）；留作系列续作

- **trends**：`enabled_trend_sources=["manual-paste"]`，无人值守无外部输入 → 本期未新增条目（同 ep04/ep05 处置，缺口如实登记）。
- **采用**：第 1 条，id `tmp-2c6a8f4b1d39`，落 `videos/regular-ep06-temperature/`。⚠️ 2026-10-24 实验品废弃，相关产物已清理。

## 选用记录（追加于 2026-10-18，ep06 常规线）

- **ep06 采用**：`tmp-2c6a8f4b1d39`（Temperature，tier3，reframe 后 composite 8.43）。
- 素材依据：`D:\AI_learning\Temperature与Top-p-新手入门教程-...-Stage1知识笔记.md`（Stage 1 主题 3，练习 1-3 已完成）+ Holtzman et al. 2019（arXiv:1904.09751，nucleus sampling 原始论文），无编造。
- 池剩余：`ctx-5e9d1c3a8b62`（上下文窗口，留作系列续作）。

---

## 抓热点（cheat-trends · 2026-10-18 心跳 · ep07）

> 源：`enabled_trend_sources = ["aihot","manual-paste"]`。本次 **aihot 实际启用**（首次非空跑）：
> `latest` 2 条 / `latest?window=7d` 10 条 / `hot` Top10，抓取时间 2026-10-18 20:53（Asia/Shanghai）。
> manual-paste：无人值守无输入，跳过（兜底位保留）。
> 去重：与 `candidates.md` 既有 5 条、`predictions/*.md` 已发 7 份比对，aihot 条目均为新条目。
> 粗打分口径：`composite (rough, snapshot-based)`，rubric v0 等权，仅用于「值不值得展开写」的粗筛。

抓回来的条目按账号适配度筛（AI 学习笔记 / 可讲机制 / 非产品测评 / 非社会议题），保留 3 条入库：

### [tier2] DeepSeek 开放自研搜索 API：模型为什么需要「外面的书架」
- **id**: 9b081425c973
- **source**: trend:aihot（hot #1/#5、7d #6，原文 api-docs.deepseek.com 2026-10-17）
- **snapshot_at**: 2026-10-18
- **category**: 主线·学习笔记·RAG/检索
- **composite (rough, snapshot-based)**: 9.14 — ER=4 HP=5 QL=4 NA=5 AB=5 SR=5 SAT=4
- **predicted bucket**: 平台通用默认（冷启动无 baseline）
- **note**: 钩子=「问 AI 今天的事，它答上个月的事」；机制链=知识截止→幻觉→外部记忆→切块/向量/召回；QL=三档做法+判据+要出处。

### [tier3] Muse Spark Open 登顶 Code Arena：开源模型现在什么水位
- **id**: 4f7c2a91d0be
- **source**: trend:aihot（7d #8、hot #8，Arena / Meta）
- **snapshot_at**: 2026-10-18
- **category**: 副线·模型动态
- **composite (rough, snapshot-based)**: 7.14 — ER=3 HP=3 QL=2 NA=3 AB=3 SR=5 SAT=3
- **predicted bucket**: 平台通用默认
- **note**: 纯榜单新闻，无可执行片段，落回「念新闻」风险高；只作备选。

### [tier3] Claude 查明 NIST 椭圆曲线种子来源
- **id**: c1d9e8b7a6f5
- **source**: trend:aihot（7d #10、hot #9，Anthropic Research）
- **snapshot_at**: 2026-10-18
- **category**: 副线·AI 能力边界
- **composite (rough, snapshot-based)**: 7.43 — ER=5 HP=4 QL=2 NA=4 AB=2 SR=4 SAT=3
- **predicted bucket**: 平台通用默认
- **note**: 故事极强（半小时破解 30 年悬案）但密码学门槛过高，AB 窄；留作远期。

未入库（原因）：德国法院裁定 Google 为 AI 摘要担责（法律/时政边缘，红线）；华硕 ProArt 37999 元实测（产品测评+软广风险）；Anthropic 雇佣/预期调查（就业社会议题，红线）；DeepSeek-V4.1-Flash-1017 更新（纯版本新闻，无机制可讲）。

## 推荐结果（cheat-recommend · 2026-10-18 心跳 · ep07）

> rubric v0 / buffer 🟢（已产出待发 2 篇：ep05、ep06，均 awaiting_publish；cadence 隔日更）/ 池内可发候选 2 条（`ctx-*` + 新增 `9b08*`）。
> 去重：`tok-*`(ep03)、`pmt-*`(ep04)、`agt-*`(ep05)、`tmp-*`(ep06) 已占用。

📌 第 1 条 — **稳分（采用）**：
**[tier2] [9.14] AI 为什么不知道今天的事：知识截止与检索增强（RAG）**
- 维度：ER=4 HP=5 QL=4 NA=5 AB=5 SR=5 SAT=4
- rationale：本号前四篇分别是定义类（Token）、方法类（Prompt）、调试类（Agent Loop）、参数机制类（Temperature），**没有一篇是「现象→外挂机制」类**；且 SR=5 是池内首个风口型样本，正好补冷启动取样里缺的「SR 主导」格。
- 锚点：ep03 Token（8.57 / 3:35 / 24h 浏览 147 赞 3）——同为「LLM 基础 + 生活化比喻」；ep06 Temperature（8.43 / 2:50 / 待发）——同为「现象开头 + 机制收束」。
- 风险与处理：① RAG 站内笔记很多（本次 search_feeds 20 条，头部 10603 赞）→ 差异化靠「知识截止 + 幻觉」切入，不做流程八股复述；② 涉及厂商 → 只引官方文档事实，不做产品测评；③ 128k token 是微软文档举的例子 → 口播明确「以一个模型为例」。

🧪 第 2 条 — **实验性（留池）**：
**[tier3] [7.43] 上下文窗口到底装多少**
- 维度：ER=4 HP=4 QL=4 NA=4 AB=4 SR=3 SAT=3
- 不作为本期：与 ep03 Token、本期 token 预算段高度重叠；连续两期同一心智模型易疲劳（DUPLICATE_CATEGORY_LOOKBACK 未过），留作 RAG 系列续作（「召回几块才够」）。

- **trends**：✅ aihot 3 个端点实跑成功（latest 2 / 7d 10 / hot 10）；入库 3 条，其余 7 条按红线或适配度剔除，理由逐条登记在上方。
- **采用**：第 1 条，id `9b081425c973`，落 `videos/regular-ep07-rag/`。⚠️ 2026-10-24 实验品废弃，相关产物已清理。

## 选用记录（追加于 2026-10-18，ep07 常规线）

- **ep07 采用**：`9b081425c973`（知识截止 + RAG，tier2，粗打分 9.14，SR 主导型首个样本）。
- 素材依据：arXiv:2005.11401（RAG 原始论文）+ arXiv:2509.04664（幻觉成因）+ Microsoft Learn RAG 文档 + DeepSeek API 更新日志（2026-10-17）+ 站内 search_feeds 对标（需求侧信号）。
- 池剩余：`ctx-5e9d1c3a8b62`（上下文窗口，RAG 系列续作候选）。

---

## 抓热点（cheat-trends · 2026-10-19 心跳 · ep08）

> 源：`enabled_trend_sources = ["aihot","manual-paste"]`。本次 aihot 三个端点实跑成功：
> `latest` 3 条 / `latest?window=7d` 10 条 / `hot` Top10，抓取时间 2026-10-19 19:34（Asia/Shanghai）。
> manual-paste：无人值守无输入，跳过（兜底位保留）。
> 去重：与 `candidates.md` 既有 8 条、`predictions/*.md` 已发 8 份比对。DeepSeek 搜索 API（7d #8）与
> ep07 已用候选 `9b081425c973` 同一事件 → 按已占用跳过。
> 粗打分口径：`composite (rough, snapshot-based)`，rubric v0 等权 `(Σ7)/7×2`，仅用于「值不值得展开写」的粗筛。

抓回来的条目按账号适配度筛（AI 学习笔记 / 可讲机制 / 非产品测评 / 非社会议题），保留 2 条入库：

### [tier2] 浏览器智能体是怎么「看见」网页的
- **id**: brw-8f2c6d1a94e7
- **source**: trend:aihot（latest #2、7d #2，分类=教程；原文 browser-use.com/posts/browser-agents 2026-10-18）
- **snapshot_at**: 2026-10-19
- **category**: 主线·学习笔记·Agent 机制
- **composite (rough, snapshot-based)**: 8.86 — ER=5 HP=5 QL=4 NA=5 AB=5 SR=4 SAT=3
- **predicted bucket**: 平台通用默认（冷启动无 baseline）
- **note**: 钩子=「AI 替你点网页，它压根没看见」；机制链=三件套（模型/harness/浏览器）→ 观察-动作-检查循环 → DOM / 无障碍树 / 截图三种读法 → API>脚本>智能体 选型；QL=只读起步清单 + 三档判断。站内需求侧强（同类笔记 2668 赞 / 3867 藏），但现有内容全是产品测评与新闻，**没有一篇讲它怎么读页面** → 差异化成立。

### [tier3] 浏览器自动化该怎么选：智能体、脚本还是 API
- **id**: brw-c3a71e5f208d
- **source**: trend:aihot（同上原文 §05，独立成条）
- **snapshot_at**: 2026-10-19
- **category**: 主线·学习笔记·选型方法
- **composite (rough, snapshot-based)**: 7.71 — ER=4 HP=4 QL=5 NA=3 AB=5 SR=3 SAT=3
- **predicted bucket**: 平台通用默认
- **note**: 纯选型对照，可执行性强（QL=5）但叙事弧弱（NA=3），单独成篇会变成「三选一表格」；**并入上一条做第 07 章**，不单独发。

未入库（原因）：德国法院裁定 Google 为 AI Overview 担责（法律/时政边缘，红线）；华硕 ProArt 37999 元实测 ×2（产品测评+软广风险）；WorkBuddy 更新 DeepSeek（纯版本新闻）；DeepSeek V4.1-Flash 登顶 Code Arena / Muse Spark 登顶（榜单新闻，无机制）；Anthropic 雇佣报告（就业社会议题，红线）；OpenCode 遭攻击（安全事件，无机制可讲，且不宜展开攻击细节）；MiniMax M3.1 预告（纯预告）；OpenAI aurora 模型引用（传闻）；Anthropic 联创 GDP 预测（宏观预测，红线边缘）；豆包算力分配（厂商回应，非技术机制）。

## 推荐结果（cheat-recommend · 2026-10-19 心跳 · ep08）

> rubric v0 / buffer 🟢（已产出待发 3 篇：ep05、ep06、ep07，均 awaiting_publish；cadence 隔日更 → buffer 实际偏积压，本期为验证片，按主控派活执行）。
> 去重：`tok-*`(ep03)、`pmt-*`(ep04)、`agt-*`(ep05)、`tmp-*`(ep06)、`9b08*`(ep07) 已占用；`ctx-*` 仍留池。

📌 第 1 条 — **稳分（采用）**：
**[tier2] [8.86] 浏览器智能体是怎么「看见」网页的**
- 维度：ER=5 HP=5 QL=4 NA=5 AB=5 SR=4 SAT=3
- rationale：本号前五篇分别是定义类（Token）、方法类（Prompt）、调试类（Agent Loop）、参数机制类（Temperature）、现象→外挂机制类（RAG）。**没有一篇讲「智能体的感知层」**——它和 ep05 的「循环」是一对：ep05 讲转起来，本篇讲它拿什么做判断。且三种读法的取舍是**可以画出来**的机制（DOM / 无障碍树 / 截图），不是流程图八股。
- 锚点：ep07 RAG（8.86 / 2:50 / 待发）——同为「机制拆解 + 选型边界」；ep03 Token（8.57 / 3:35 / 24h 浏览 147 赞 3）——同为「底层概念 + 生活化比喻」。
- 风险与处理：① 站内同类笔记已多（头部 2668 赞）但全是测评/新闻 → 差异化靠「它到底读到什么」切入，不做产品推荐；② 涉及 Browser Use 厂商 → 只引其公开技术文章与文档事实，不做测评、不放链接；③ 用量占比是「跑了哪些任务」不是「成功率」，口播必须说清，避免变成效果承诺。

🧪 第 2 条 — **实验性（并入，不单独发）**：
**[tier3] [7.71] 浏览器自动化该怎么选：智能体、脚本还是 API** —— 作为本篇第 07 章（选型），与主条共享一次拍摄成本。

- **trends**：✅ aihot 3 端点实跑成功（latest 3 / 7d 10 / hot 10）；入库 2 条，其余 11 条按红线或适配度剔除，理由逐条登记在上方。
- **采用**：第 1 条，id `brw-8f2c6d1a94e7`，落 `videos/regular-ep08-browseragent/`。⚠️ 2026-10-24 实验品废弃，相关产物已清理。

---

## 抓热点（cheat-trends · 2026-10-20 心跳 · ep09）

> 源：`enabled_trend_sources = ["aihot","manual-paste"]`。本次 aihot 三端点实跑：
> `latest` 10 条 / `latest?window=7d` 10 条 / `hot` Top10，抓取时间 2026-10-20 10:03（Asia/Shanghai）。
> manual-paste：无人值守无输入，跳过（兜底位保留）。
> 去重：与 `candidates.md` 既有 10 条、`predictions/*.md` 已发 9 份比对；DeepSeek 搜索 API（hot #2/#5）与 ep07 已用候选 `9b081425c973` 同一事件 → 按已占用跳过。
> 粗打分口径：`composite (rough, snapshot-based)`，rubric v0 等权 `(Σ7)/7×2`，仅用于「值不值得展开写」的粗筛。

抓回来的条目按账号适配度筛（AI 学习笔记 / 可讲机制 / 非产品测评 / 非社会议题），保留 2 条入库：

### [tier1] AI 干活为什么只成一半：斯坦福两套基准测出的「交接失败」
- **id**: agt-rel-7c4d9f20b8a1
- **source**: trend:aihot（latest #2、7d #2，分类=论文；原文 hai.stanford.edu 2026-10-19；另交叉 arXiv:2605.02240 / arXiv:2604.09937）
- **snapshot_at**: 2026-10-20
- **category**: 主线·学习笔记·Agent 可靠性
- **composite (rough, snapshot-based)**: 9.14 — ER=5 HP=5 QL=4 NA=5 AB=5 SR=5 SAT=4
- **predicted bucket**: 平台通用默认（冷启动无 baseline）
- **note**: 钩子=「执照考满分，真活只成 46%」；机制链=考试 vs 干活 → 两套基准（100/670 与 135/1698）→ 46/19/28/36.3 → 62% 写对没做、82.8 vs 26.7 → 跨系统丢信息 → 三动作（切段/留卡/验结果）。站内需求侧：`search_feeds("AI智能体")` 头部 41091 赞 / 88148 藏，但全是教程/转行，**没有一篇讲「它到底卡在哪」** → 差异化成立。

### [tier3] 语音智能体为什么总要愣三秒：非阻塞工具调用
- **id**: voice-3b8e1a5c7d92
- **source**: trend:aihot（latest #10，分类=教程；Google Developers Blog 2026-10-19，ADK + 流式工具）
- **snapshot_at**: 2026-10-20
- **category**: 主线·学习笔记·实时交互
- **composite (rough, snapshot-based)**: 7.71 — ER=4 HP=4 QL=3 NA=4 AB=3 SR=4 SAT=3
- **predicted bucket**: 平台通用默认
- **note**: 钩子=「AI 语音总要等两秒」；机制=听/想/说三段 + 工具调用卡在中间 + 先说一句占位。**未采用原因**：① 原文 WebFetch 失败，公网交叉只有 aihot 摘要一条，不满足「≥2 独立来源」；② 站内同题全是「AI 恋人/豆包打电话」的产品向内容，机制向内容的受众未验证；留作后续候选。

未入库（原因）：美国土安部令移除 DeepSeek 及其关联产品（政策/地缘，红线）；OpenAI 前工程师涉窃密（司法个案 + 政治背景，红线）；Character.AI 申请破产、迪士尼竞购（商业事件，无机制可讲）；MiniMax M3.1 / Mercury 3 / FLUX 3 Max / GPT-6 COBOL（纯模型版本新闻，无机制可讲，且 Mercury 3 有「评测争议」不宜做单篇科普）；Apate.ai 用 AI 反诈（有意思但属行业案例，非 AI 学习笔记主线，且涉及诈骗细节）；Anthropic 公益基金 / 450 亿美元算力协议（资本新闻）；Viggle JST-2 / MiniMax 预告（纯发布预告）；斯坦福医疗 AI 评测本身已入库（见上）。

## 推荐结果（cheat-recommend · 2026-10-20 心跳 · ep09）

> rubric v0 / buffer 🟢（已产出待发 4 篇：ep05/ep06/ep07/ep08，均 awaiting_publish；cadence 隔日更 → buffer 实际偏积压，本期按主控派活执行）/ 池内可发候选 2 条（`ctx-*` + 新增 `agt-rel-*`）。
> 去重：`tok-*`(ep03)、`pmt-*`(ep04)、`agt-*`(ep05)、`tmp-*`(ep06)、`9b08*`(ep07)、`brw-*`(ep08) 已占用；`ctx-*` 仍留池。

📌 第 1 条 — **稳分（采用）**：
**[tier1] [9.14] AI 干活为什么只成一半：斯坦福两套基准测出的「交接失败」**
- 维度：ER=5 HP=5 QL=4 NA=5 AB=5 SR=5 SAT=4
- rationale：本号前六篇分别是定义类（Token）、方法类（Prompt）、调试类（Agent Loop）、参数机制类（Temperature）、现象→外挂机制类（RAG）、感知层（浏览器智能体）——**没有一篇讲「它在真实流程里为什么会失败」**。且这是常规线第一个 SR+ER 双 5 样本，正好补冷启动取样里缺的「热点 × 可靠性」格。
- 锚点：ep03 Token（8.57 / 147 阅读）——同为「底层概念 + 具体数字」；ep07 RAG（8.86 / 待发）——同为「用外部证据撑机制」。
- 风险与处理：① 医疗场景容易被误读成「AI 看病」→ 全片只讲**任务完成率**，不出现任何诊疗建议；② 46% 与 36.3% 口径不同 → 口播明确「不能直接比，只看方向」；③ 站内同题全是教程 → 差异化靠「它到底卡在哪」切入，不做产品推荐。

🧪 第 2 条 — **实验性（留池）**：
**[tier3] [7.71] 语音智能体为什么总要愣三秒**
- 维度：ER=4 HP=4 QL=3 NA=4 AB=3 SR=4 SAT=3
- 不作为本期：公网交叉只有 1 条可核实来源（原文抓取失败），不满足「≥2 独立来源」硬约束；留作补齐信源后的候选。

- **trends**：✅ aihot 3 端点实跑成功（latest 10 / 7d 10 / hot 10）；入库 2 条，其余 11 条按红线或适配度剔除，理由逐条登记在上方。
- **采用**：第 1 条，id `agt-rel-7c4d9f20b8a1`，落 `videos/regular-ep09-reliability/`。

## 选用记录（追加于 2026-10-20，ep09 常规线）

- **ep09 采用**：`agt-rel-7c4d9f20b8a1`（Agent 可靠性，tier1，粗打分 9.14，常规线首个 SR=5 样本）。
- 素材依据：Stanford HAI News（2026-10-19）+ arXiv:2605.02240（PhysicianBench）+ arXiv:2604.09937（HealthAdminBench）+ Nat Med 32,943–951（MedHELM）+ 站内 `search_feeds("AI智能体")` 需求侧对标。
- 池剩余：`ctx-5e9d1c3a8b62`（上下文窗口）、`voice-3b8e1a5c7d92`（语音智能体，待补信源）。
