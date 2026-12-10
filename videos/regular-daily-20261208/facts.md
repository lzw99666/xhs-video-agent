# facts.md — AI 回答断在半句（输出上限）· 2026-12-08

> 调研卡。信源全部来自公网官方文档，2026-12-08 采集；关键句为原文引用，口播只做转述不改事实。

## 一、信源清单

| # | 来源 | URL | 采集日期 | 用途 |
|---|---|---|---|---|
| S1 | OpenAI API Reference · Chat（`finish_reason` / `max_completion_tokens`） | https://developers.openai.com/api/reference/resources/chat | 2026-12-08 | 撞上限的机械信号 |
| S2 | Anthropic · Claude Messages API（`max_tokens`） | https://platform.claude.com/docs/en/api/messages | 2026-12-08 | 输出上限是必填参数、含思考 token |
| S3 | OpenAI Help Center · What are tokens | https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them | 2026-12-08 | token 定义与英文换算 |

## 二、关键数据（带出处）

1. **`finish_reason` 的取值**（S1 原文）：
   > "The reason the model stopped generating tokens. This will be `stop` if the model hit a natural stop point or a provided stop sequence, `length` if the maximum number of tokens specified in the request was reached, `content_filter` if content was omitted due to a flag from our content filters, `tool_calls` if the model called a tool..."
   - 口播只取两句：自然收尾标 `stop`；撞到请求里设的最大 token 数，标 `length`。

2. **`max_completion_tokens` 的定义**（S1 原文）：
   > "An upper bound for the number of tokens that can be generated for a completion, including visible output tokens and reasoning tokens."
   - 即：上限管的是"这次生成"的总量，不只是你能看见的字。

3. **`max_tokens` 的定义与必填性**（S2 原文）：
   > "The maximum number of tokens to generate before stopping."
   > "Note that our models may stop before reaching this maximum. The limit applies to each call to the requested model."
   > "Thinking tokens count toward your max_tokens limit."
   - 该参数在文档的参数表里无 `optional` 标记，属必填；文档不写默认值，只说"不同模型有不同的最大值"。

4. **token 的定义与英文换算**（S3 原文）：
   > "Tokens are the units that OpenAI models use to process text. A token can represent a character, part of a word, a whole word, or punctuation."
   > "1 token is approximately 4 characters." / "1 token is approximately three-quarters of a word."
   > "The same text can produce different token counts depending on the model, its encoding, and the language."
   - 注意：官方**只给英文换算**，并明说其他语言的字符-token 关系不同；口播不得把英文换算直接套到中文。

5. **上限不是"故障"，是请求参数**：S1/S2 都把上限写成调用方传入的参数，撞顶只是返回一个原因值，不产生报错。这一点是"断在半句 ≠ 网络问题"的根据。

6. **中文换算的口径缺口**：S3 明说非英文关系不同，但未给中文系数。口播因此**不报中文 token 系数**，只说"中文要另算，别按字数估"。

## 三、抽象概念 → 视觉比喻映射

| 概念 | 观众能看见的物 | 画面做法 |
|---|---|---|
| 输出上限 | 一条有刻度的横条，走到尽头就断 | 横条 + 断点 + 「length」标签 |
| 自然收尾 vs 撞顶 | 两条到达方式：走完 / 被切 | 并排两条，一条收口、一条齐口切断 |
| token | 文字的"碎片格" | 一句话被切成若干格子，标 4 字符 ≈ 1 格 |
| 断在半句 | 句子末尾悬空 | 大字「因此，」+ 光标停在后面 |
| 算力/等待成本 | 时间条与账单 | 长条拉长 → 等待条同步拉长 |
| 继续 | 从断点接上 | 断口两侧对齐，右侧补上后半句 |

## 四、教学设计

**教学目标**：看完能判断"AI 断在半句"是不是撞了输出上限，并用「继续 / 先要目录再分段 / 分文件要代码」三个动作把完整结果拿回来。

**观众前置假设**：用过至少一个 AI 聊天工具，见过回答中途停住；不知道 token 怎么算，也不知道接口会返回一个"停止原因"；不需要懂编程，但能看懂一行英文参数名。

**每个例子的完整上下文**：
- 例子一（拍 1）：让 AI 写一段代码，写到一半断在「因此，」。为什么是代码：观众最常让它写的就是代码和长文，而这两类最容易撞顶；为什么断在「因此，」：模型按 token 排队输出，切点落在哪就是哪，不会替你补标点。
- 例子二（拍 3）：OpenAI 文档里 `finish_reason` 的两个值。原始上下文是接口返回体，这里只截"原因字段"那一段，不搬整页。
- 例子三（拍 4）：Claude 文档里 `max_tokens` 的定义。它比 OpenAI 更直白——上限是**必填**的，而且思考 token 也算在里头。
- 例子四（拍 5）：token 的英文换算（4 字符 ≈ 1 token）。**明确标注这是英文口径**，中文不套用。

**体验翻译**：把"输出上限"翻成"一次回答的字数格子"——格子是提前画好的，写满就停，不会因为你想看完整句子而多给一格。把"撞顶"翻成"话说到一半被按停"。

**结尾落点**：三个信号（结尾没标点 / 代码括号没闭合 / 说「继续」能无缝接上）+ 三个动作（继续说继续 / 先要目录再分段 / 代码分文件要）；回收拍 1 的「因此，」——不是它笨，是那一格用完了。

**论证链·叙事弧**：你见过它断在半句 → 这不是网络也不是偷懒，是一次回答的配额到顶（两条官方文档各给一个证据）→ 配额按 token 算，中文还得另算 → 平台为什么非封顶不可（等待 + 算力）→ 怎么一眼判断撞顶 → 怎么接着要 → 回收。每章承接上一章留下的问题：为什么会断 → 凭什么是配额 → 配额怎么计量 → 为什么要有这条线 → 那我怎么判断 → 那我怎么办。

## 五、实证清单

本条无第一人称经历表述；文中"我"仅用于叙述动作（"我让它写"属通用场景，不声称个人实测）。截图均为 2026-12-08 自截官方文档页面，见 outline 素材清单。
