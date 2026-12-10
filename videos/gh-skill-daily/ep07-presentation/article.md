# AI 编的引用，有仓库管了

你让 AI 补几篇参考文献，它给得又快又整齐。挨个点 DOI，有的查无此文，有的点开是另一篇。

这不是它偷懒。2023 年《Scientific Reports》上有一个对照实验：让 GPT-4 生成 636 条学术引用，其中 **18% 是编的**，真实的那部分里还有 24% 有实质性错误（卷期、页码、年份）。GPT-3.5 更糟，55% 是编的。

问题不在知识量，在流程。AI 默认按"看起来对不对"写，不按"库里有没有"写。要让它少编，得给它一套查库、核验、出处齐全的工序。

有个仓库就是把工序写下来的：**K-Dense-AI/scientific-agent-skills**，五万九千星，177 个科研技能，覆盖生信、化学、临床、统计、论文写作。它原名 claude-scientific-skills，现在改名，旧地址也能跳过去。

装它一行命令：`npx skills add K-Dense-AI/scientific-agent-skills`。Claude Code、Cursor、Codex、Gemini CLI 都能用。装完别全开，先挑一个。

仓库有 3,497 个文件，真正有用的是三个目录：`skills/` 放 177 份说明书，`tests/` 放 370 个测试文件，`docs/` 放图鉴。其余是文档图和脚本。

每个技能就是一个文件夹，里面一份 `SKILL.md`：写清这个流程什么时候用、允许调哪些工具、依赖哪些网站、最后怎么验。比如管引用的 `citation-management`，说明书画了三步——先去 OpenAlex、PubMed、Google Scholar 找论文；再从 CrossRef、arXiv、DataCite 提元数据；最后逐条核验，输出 BibTeX。它的 `compatibility` 里写死了 7 个数据源域名，连 OpenAlex 的联系邮箱变量都列了出来。它想编，也得先过这七道门。

另外两个技能能看出它不是"提示词合集"：`database-lookup` 用一张表列了 80 个数据库，从 PubChem 到 ClinicalTrials，要求先写清检索条件、再翻页、最后交出别人能复现的记录；`statistical-analysis` 先查假设、再算效应量、按 APA 报告，说明书里自己写着"数值检查不能证明假设或科学有效性"——它不替你下结论。

谁该装：要查文献的、要跑统计的、要写论文的。谁别装：只做文档排版的——2.72.0 版已经把 docx、pdf、pptx、xlsx 四个技能拆出去了；不做科研、只想让 AI 写周报的，也别装。仓库自己也在安全声明里说：别一次全装，社区贡献审核有限，装前先读 `SKILL.md`。

回到开头。AI 编引用，不是它坏，是没人给它查库的流程。今晚只装一个 `citation-management`，拿正在写的作业试一次：让它先查库，再补引用。

记住两件事：仓库全名 **K-Dense-AI/scientific-agent-skills**（旧名也搜得到）；别一次装 177 个。
