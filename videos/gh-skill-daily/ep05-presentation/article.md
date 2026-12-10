# 一个会给技能出考卷的仓库

## 一、那个没被翻开的技能

你装了五十多个技能，问 AI 一个再具体不过的问题：这个落地页的留资表单，留几个字段合适？它答得很顺，给了你五条建议，每条都挺像那么回事。但你翻回去看聊天记录，它一次都没有打开你装的那个转化率技能。

这不是模型能力的问题。技能就是一份写给 AI 看的说明书，开头一句写清楚"当用户想要做什么的时候，用我"。模型每轮对话开始前看到的，不是这五十份说明书的全文，而是每份说明书开头那一句。它凭这一句决定要不要翻开全文。所以，如果这一句没写对，后面写得再好也不会被读到。

这就解释了为什么很多人的技能包装了跟没装一样：不是技能不好，是它在正确的时机没有被想起来。

## 二、这个仓库长什么样

GitHub 上的 coreyhaines31/marketingskills，六万星，三天涨了五百四十，fork 八千七百多，MIT 协议，2026 年 1 月创建，最后更新是 2026 年 11 月 11 日。作者 Corey Haines 写这些技能的初衷，是给"技术型营销人和创始人"——也就是既要写代码又要写落地页的那种人。

它一共 53 个技能，覆盖 SEO、转化率优化、文案、定价、上线、邮件、付费广告这些营销环节。顶层十个目录：.agents、.claude-plugin、.codex-plugin、.github、docs、evals、scripts、skills、tests、tools。有用的只有三个：skills 是那 53 份说明书，evals 是考卷，tools 是把营销账号接进来的集成层。

## 三、说明书写成什么样

打开 skills/cro/SKILL.md，最上面是一个 frontmatter 表。description 那一栏是一整句话：

"When the user wants more conversions from a page or form, or asks why a page isn't converting, what to change first, or whether to add or remove a field or element: landing and pricing pages, lead forms, or a URL shared for feedback. For signup flows, see signup. For activation, see onboarding. For popups, see popups. For running the test, see ab-testing."

这句话干了四件事：先写用户想干什么，再写用户会怎么问，再划清范围（落地页、定价页、留资表单），最后指路——注册流程去找 signup，激活去找 onboarding，弹窗去找 popups，要跑测试去找 ab-testing。仓库给描述定的上限是 500 个字符，要求写清五件事：这个技能做什么、回答哪些问题、覆盖哪些不同场景、有哪条硬规则、该用哪个邻居技能代替。

再往下是 Initial Assessment，第一句就是"先看有没有 product-marketing 的上下文文件"，路径是 .agents/product-marketing.md。整个仓库的 53 个技能都这样：动手之前，先读那一份产品与受众的定义。这份文件是底座，其他技能都站在它上面。

## 四、考卷才是重点

evals/triggers 这个目录和 skills 平级。里面有 README.md、prompts.json、heldout.json、heldout2.json、heldout3.json、heldout4.json，还有一个跑分的脚本 scripts/trigger-eval.mjs。

跑法写在 README 里：把整个包当成一个 plugin 装进 headless 的 Claude Code，关掉用户设置和本机设置，只留 Skill 这一个工具可用，然后一条一条喂题。模型第一个调用的技能，就是它这道题的答案，拿去和预期比对。

出题的讲究在分类上。prompts.json 里每个技能三道题：直接问（用户直说要干什么）、间接问（绕着说）、擦边问（near-miss，听起来像这个技能，其实该另一个技能接）。另外还有 12 条跟营销完全无关的题，用来抓误触发——不该触发的场景触发了，也是错。

heldout 是留出来不看的题库，每份 106 条，每个技能两条加八条非营销题。写描述的人不许读这些题，改完描述拿它考一次，才知道是真变好了还是背下了答案。heldout3 和 heldout4 专门收判断类问法："我们该不该说这句""这两个选哪个""这样行不行"——这类问题最容易绕过技能，因为模型凭常识就能答。

判分有六种结果：答对、挑错技能、挑到包外的技能、干脆没触发、不该触发却触发了、跑挂了。跑挂的不计入分数。

## 五、考出来的三件事

第一件，装得越多越乱。prompts.json 单包考，从 96.2% 一路改到 100%；可一旦装 90 个别的技能一起考，只剩 94.3% 到 98.7%。判断类问法更难看：heldout3 单包 73.6%，加上 90 个技能掉到 58.5% 和 62.3%——十道该翻技能的题，有四五道它直接凭印象答了。改完描述之后回到 96.2% 和 97.2%。

第二件，改完还剩尾巴。装 90 个技能时，判断类问法里仍有约 7% 被"不用技能直接答"，剩下的一部分流向了邻居技能，比如 marketing-ideas 的题被 marketing-plan 接走。README 自己也写了这个结论，没有藏。

第三件，分数本身会飘。同一批 106 条题、同一个拥挤条件，重跑三次是 80.2%、84.0%、87.7%。README 的原话是：别看单次跑动里几个点的变化。每道题在 Sonnet 上大约五美分，所以重复跑是要花钱的。

## 六、谁该装，装完干什么

该装的人：你自己写落地页、定价页、上线文案，手上没有营销同事，又不想每次从零想。不该装的人：你已经有一套固定打法，或者你只想让它给你一句 slogan——这是文案需求，不是判断需求。

装法一行：npx skills add coreyhaines31/marketingskills，装到 Claude Code 要显式加 -a claude-code，否则可能只写进通用的 .agents/skills 目录，而 Claude Code 不读那里。Codex、Cursor、Windsurf 各有各的插件入口，README 里写了四到九种装法。

真正能带走的是它的写法，不是它的技能：给你自己的技能，开头写一句"当用户想要……时"，把这句写到能跟邻居技能区分开；再补一道擦边反例，写清什么情况下该用哪个邻居，而不是用你。
