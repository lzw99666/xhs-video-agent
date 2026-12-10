# facts.md — 128K 上下文，AI 只看两头

> 调研日期：2026-12-03。选题线：常规。信源以公网为主，四条独立来源交叉（同行评审论文 / 基准测试论文 / 厂商官方工程博客 / 第三方大规模评测），其中三条为一手公网材料。
> 所有数字标注出处；只有明确写着「推算」的才是推算，其余均为原文或原文表格数值。

## 一、信源清单

| # | 来源 | 类型 | 用途 | 采集日期 |
|---|---|---|---|---|
| S1 | Liu et al., *Lost in the Middle: How Language Models Use Long Contexts*, TACL 2023（arXiv:2307.03172v3） | 同行评审论文（一手） | U 型曲线；位置对准确率的影响；20 文档各位置准确率表；扩展窗口版与原版曲线重合 | 2026-12-03 |
| S2 | Hsieh et al., *RULER: What's the Real Context Size of Your Long-Context Language Models?*, COLM 2024（arXiv:2404.06654v3） | 基准测试论文（一手） | 17 个宣称 ≥32K 的模型只有一半在 32K 维持合格表现；标称长度 ≠ 有效长度 | 2026-12-03 |
| S3 | Anthropic 工程博客《Effective context engineering for AI agents》（2025-09-29） | 厂商官方工程博客（一手） | context rot 定义；注意力预算；n² 两两关系；是"斜率"不是"断崖" | 2026-12-03 |
| S4 | Chroma 研究报告《Context Rot: How Increasing Input Tokens Impacts LLM Performance》（2025） | 第三方大规模评测 | 18 个模型、194,480 次调用；最简单的任务也随长度变不稳；聚焦 300 token vs 全文 113k 的对比 | 2026-12-03 |

交叉结论：S1（位置）与 S3/S4（长度）方向一致——**长上下文不是均匀可用**；S2 给出"标称 vs 有效"的量级；S3 给机制解释（注意力预算 / n²），S4 给规模证据（18 模型、19 万次调用）。四源互不依赖，无单源复述。

## 二、关键数据（逐条带出处）

### 2.1 位置：两头强，中间弱（S1）

多文档问答任务：给 k 篇文档，只有 1 篇含答案，其余是干扰项，答案文档位置可调。20 篇文档设置下（NaturalQuestions-Open，2,655 条问题）：

| 模型 | 答案在开头（Idx 0） | 答案在中间（Idx 9） | 答案在结尾（Idx 19） |
|---|---|---|---|
| GPT-3.5-Turbo | **75.8%** | **53.8%** | 63.2% |
| Claude-1.3 | 59.9% | 56.8% | 60.1% |
| MPT-30B-Instruct | 53.7% | 52.2% | 56.3% |
| LongChat-13B（16K） | 68.6% | 55.3% | 55.0% |

- 原文结论句：「GPT-3.5-Turbo's multi-document QA performance can drop by more than 20%—in the worst case, performance in 20- and 30-document settings is lower than performance without *any* input documents (i.e., closed-book performance; 56.1%).」
- 即：答案放中间时 53.8%，**低于一篇文档都不给的 56.1%**。
- 原文还有 GPT-4 的定性结论：「GPT-4 ... still shows a U-shaped performance curve」，同样两头高、中间低（附录 D，500 例子集，未给逐位置百分比）。
- 规模警钟：20 篇文档平均只有 **2,946 token**（最长 3,920），**连 GPT-3.5-Turbo 的 4K 窗口都没填满**——U 型不是"超长才有的问题"。
- 扩展窗口版没有更好：「extended-context models are not necessarily better than their non-extended counterparts at using their input context」，4K 版与 16K 版曲线几乎重合。
- 不是所有模型都同样糟：Claude-1.3 最好与最差只差 3.1 个百分点；Llama-2 13B 基座差 20 个百分点（S1 正文）。→ 口播不能把结论说成"所有模型都一样"。

### 2.2 长度：标称窗口 ≠ 有效长度（S2）

- 评测 17 个长上下文模型、13 类任务；原文：「While these models all claim context sizes of 32K tokens or greater, only half of them can maintain satisfactory performance at the length of 32K.」
- 原文另一句：「almost all models exhibit large performance drops as the context length increases」。
- 例：Yi-34B 支持 200K，「reveals large room for improvement as we increase input length and task complexity」。
- 仓库 README 结果表（2026-12-03 截图 `assets/ruler-table.png`）逐行可见：**GPT-4-1106-preview、Llama3.1 (70B)、Qwen3-30B-A3B、Qwen3-8B 四行都是「宣称 128K / 有效 64K」**；也有 Jamba-1.5-large（宣称 256K / 有效 >128K）、Qwen3-235B-A22B（128K / >128K）保持住的行 → 所以口播只能说「表里还有一行」，**不能说「所有 128K 都缩水一半」**。
- 意义：**宣称 128K 的模型，能稳定用好的长度可能只有标称值的一半**（此句为对 S2 结论的中文转述，不是原文逐字；且只对表中部分模型成立）。

### 2.3 机制：注意力预算被摊薄（S3）

- 原文：「as the number of tokens in the context window increases, the model's ability to accurately recall information from that context decreases.」——这个词组就是 context rot。
- 原文：「LLMs have an "attention budget" that they draw on when parsing large volumes of context. Every new token introduced depletes this budget by some amount」。
- 原文：transformer 让每个 token 与其他 token 两两相关，「This results in n² pairwise relationships for n tokens」；上下文越长，「a model's ability to capture these pairwise relationships gets stretched thin」。
- 原文：位置编码插值等手段让模型能处理更长序列，但「with some degradation in token position understanding」；整体是「a performance gradient rather than a hard cliff」——**是斜率变差，不是到某个长度突然归零**。
- 推算（标注为推算）：n² 关系下，1 万 token = 1 亿对，10 万 token = 100 亿对。

### 2.4 规模证据：最简单的任务也不稳（S4）

- 评测 18 个模型（含 GPT-4.1、Claude 4、Gemini 2.5、Qwen3），总计 194,480 次 API 调用。
- 原文：「Across all experiments, model performance consistently degrades with increasing input length.」
- 原文：「Even on tasks as simple as non-lexical retrieval or text replication, we see increasing non-uniformity in performance as input length grows.」
- 对话记忆任务 LongMemEval：只给聚焦的约 300 token，明显好于给全文约 113k token（「we see significantly higher performance on focused prompts compared to full prompts」）。
- 反直觉边界：18 个模型一致地「在打乱顺序的 haystack 上表现更好，而不是逻辑结构化的」（「models perform better on shuffled haystacks than on logically structured ones」）→ 不要用它来论证"排版整齐就更好"，只能用来说明"塞得越多越不稳"。

### 2.5 术语

- **上下文窗口**：模型一次能接收的 token 上限，标称值如 8K / 32K / 128K / 1M。
- **token**：模型读写的最小单位，中文大致一字一词上下，英文一个词可能拆成多个。
- **U 型曲线**：准确率随"答案位置"变化的形状，两端高、中间低。
- **context rot**：上下文越长、模型对其中信息回忆越不可靠的现象。

## 三、抽象概念 → 视觉比喻映射

| 概念 | 比喻 | 画面落点 |
|---|---|---|
| 上下文窗口 | 一张工作台，不是硬盘 | 台面固定宽度，堆满后边上开始掉纸 |
| 位置效应（U 型） | 手电筒照长桌：两头亮，中间暗 | 一条长桌，光斑在两端，中间一段灰 |
| 注意力预算 / n² | 一屋子人两两握手，人越多越握不完 | 节点两两连线，连线数指数上涨，线变细变灰 |
| 标称 vs 有效长度 | 油箱标 60 升，实际能烧的只有一半 | 油表满格，但半箱是虚位 |
| 塞更多 ≠ 更好 | 往杯子继续倒水，只会溢出来把桌面弄湿 | 杯子满后继续倒，水沿着杯壁流走 |

## 四、教学设计

**① 教学目标**
看完能改掉一个习惯：把最关键的那句话（指令 / 结论 / 数字）放在开头或结尾，长文档先摘要再问，并且回答前先让它引原句。

**② 观众前置假设**
用过 ChatGPT / DeepSeek / 豆包读文档或长文，知道"上下文越长越贵/越慢"这类模糊说法；**不知道**"位置会影响准确率"，也不知道"标称窗口"和"有效窗口"不是一回事。术语（token、上下文窗口、U 型曲线）首次出现必须给一句人话解释。

**③ 每个例子的完整上下文**
- **例子 A（位置实验）**：NaturalQuestions 里 2,655 条问题，每题配 20 篇维基文档，只有 1 篇含答案、19 篇是干扰项，答案文档可以挪到第 1 位、第 10 位、第 20 位。为什么用这个：它把"位置"变成唯一变量，且 20 篇平均只有 2,946 token，连 4K 窗口都没满——排除"超长才翻车"的解释。
- **例子 B（模型横比）**：同一张表里 GPT-3.5-Turbo 掉 22 个点、Claude-1.3 只掉 3.1 个点。为什么放这两个：避免把"U 型"说成所有模型的统一宿命，同时给出"不同模型耐受力不同"的边界。
- **例子 C（标称 vs 有效）**：RULER 测 17 个宣称 ≥32K 的模型，只有一半在 32K 还合格。为什么用这个：回答"那我换个 128K 的模型是不是就好了"。
- **例子 D（规模证据）**：Chroma 18 个模型、19 万次调用，连"重复一段话"这种任务都随长度变不稳；LongMemEval 里给 300 token 聚焦版远好于 113k 全文版。为什么用这个：把结论从"某篇论文的一次实验"升级为"多家族模型的共性"。

**④ 体验翻译**
- 「75.8% → 53.8%」→ 十个问题原本能答对七个半，把关键段挪到中间只剩五个多；比你干脆不给文档（56.1%）还差。
- 「2,946 token」→ 也就是三四千字，一篇课程论文的长度，还没到窗口上限就开始漏。
- 「17 家里只有一半」→ 你花钱买的 32K/128K，不是每一家都能兑现；标称值是上限，不是承诺。
- 「n²」→ 1 万 token 是一亿对关系，10 万 token 是一百亿对；不是它不想看，是看不完。

**⑤ 结尾落点**
可执行建议（三条，当天能改）：① 关键要求写在第一句或最后一句，不要夹在第三段；② 长文档先让它出提纲/摘要，再按段落问；③ 回答前先让它摘出相关原句，摘不出就说明它没读到。
回收句：开头问"128K 的窗口，中间那段它真的看见了吗"，结尾答"能装下 ≠ 都看见；重要的那句话，要放在它照得到的地方"。

**⑥ 论证链 / 叙事弧**
一句话锁死：**它读长文会漏 → 漏在中间 → 为什么漏 → 加长窗口也没救 → 你该怎么放话**。
逐章承接：
1. 钩子（128K 也漏中间）→ 提出"漏在哪"；
2. 硬数据（75.8→53.8）→ 先兑现结论，让人愿意听机制；
3. 机制（工作台 + 注意力预算 + n²）→ 解释为什么会漏；
4. 标称 vs 有效（RULER 17 家一半）→ 回答"换更长的模型行不行"；
5. 规模证据（18 模型 19 万次）→ 回答"是不是只有老模型这样"；
6. 三条动作 → 当天可改；
7. 回收 → 把"能装下≠都看见"收成一句可复述的话。

## 五、边界与不确定

- U 型曲线的具体幅度**因模型而异**：Claude-1.3 只差 3.1 个点，GPT-3.5-Turbo 差 22 个点；口播必须说"这张表是 2023 年的老模型"，不能外推成"今天所有模型都掉 22 点"。
- RULER 的"一半"指的是**在其测试集与合格线下**的比例，不是行业统计；口播说"17 家里只有一半"，不说"一半的模型都是假的"。
- Anthropic 的 context rot 是**厂商自述 + 引用外部基准**，属于官方立场材料，不是独立实验；口播引用时说"Anthropic 自己的工程博客写的"。
- Chroma 的"打乱顺序反而更好"是反直觉结论，本篇**不写进口播**，避免观众误解成"随便排就行"；只在 facts 里留档。
- 不声称任何个人实测；所有"测过"的主语都是论文作者 / 评测机构 / 厂商。
- 三条动作是**基于上述实验的合理外推**（把关键信息放到高准确率位置、减少无关上下文、用引用做自检），不是被单独验证过的"最优实践"，口播用"更稳的做法"而非"唯一正确做法"。
