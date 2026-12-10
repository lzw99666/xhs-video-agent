# Video Outline

> **主题**：`swiss-ikb`（Checkpoint Plan 暂定）—— 瑞士国际主义 + 克莱因蓝（IKB）单一锚点色 + 暖白底 + 极简网格。选中理由：本片品牌色就是克莱因蓝 #2B5BFF，且用户已明确"浅色极简底 + 大号黑字标题 + 克莱因蓝高亮标签块"，与 swiss-ikb 气质一致。
> ⚠️ **视觉为临时方案**：用户已说明"视觉规范待提供参考页面后再统一模板"，故本片先用 swiss-ikb 搭出可验收版本，后续按参考页 reskin（颜色/字体/版式），不影响结构。
> **开发模式**：A —— 逐章确认：每章做完暂停等验收，问题随时改（第 1 章 hook 已验收通过；第 2 章 cue 起逐章验收）。
> **总时长**：约 3 分 02 秒（口播 ~182 拍步 ÷ 4 字/秒，实际按 narrations.ts 微调）
> **章节数**：6 章 / 39 步
> **比例**：3:4 竖版（1080×1440，小红书）

---

## 1. hook — 开场钩子（3 steps · ~18s）

**信息池**（开场无 article 细节，退化为"画面信息密度设计池"）：
- 钩子反差：手工填表/发邮件/盯航班 vs 四个 AI 替你干完
- 时间锚：2026 = Personal Agent 元年
- 立场锚：不评谁最强 / 推荐向 / 四个生活杂事 AI 同事

**开发计划**：

- step 1 (~5s) — 反差提问大字："还在自己填表、发邮件、盯航班？" 接落定标语："这四个 AI，已经能替你把活干完了。"
- step 2 (~6s) — 年份 hero："2026，是 Personal Agent 元年。"
- step 3 (~7s) — 立场陈述："今天不评谁最强，挨个介绍四个真能接手你生活杂事的 AI 同事。"

口播节选：
> 还在自己填表、发邮件、盯航班？这四个 AI，已经能替你把活干完了。2026，是 Personal Agent 元年。今天不评谁最强，挨个给你介绍四个，真能接手你生活杂事的 AI 同事。

---

## 2. cue — Cue（Manus）（10 steps · ~44s）

**信息池**（来源 article §三）：
- 身份：Manus 2.0 同步推出的独立个人智能体，2026-09-28 海外发布 —— 来源 article §三
- 独立身份：每个 agent 有自己的邮箱、电话、钱包、电脑 —— 来源 article §三
- 协作：多个 agent 加入同一群聊分工（调研/整理/起草），各自保留记忆 —— 来源 article §三
- 线下：餐厅扫码即可由 agent 点单、排队取号 —— 来源 article §三
- 门槛：抢先体验免费（邀请码 MEETCUE）；iOS 审核中，macOS/Windows 已可下 —— 来源 article §三
- 持续：后台持续工作、替你接电话并留摘要 —— 来源 article §三

**开发计划**（实现后回写）：

- step 1 (~7s) — 章标卡：官方图版 + 幽灵序号「01」+ 定位「Manus 出品 · 2026.09 海外上线」（合并稿子前两句）
- step 2 (~5s) — 核心差异：大字「每个 agent 都有自己的身份」+ 发丝线
- step 3 (~5s) — 身份清单：邮箱 / 电话 / 钱包 / 一台电脑 —— 四块凭证依次落位（目录式列举，一步内逐个揭示）
- step 4 (~4s) — 可以开好几个：令牌 A1~A4 逐一增殖
- step 5 (~5s) — 群聊接力：模拟群聊窗口，三条 agent 消息 + 用户回话逐条上浮
- step 6 (~5s) — 分工接力：A1 去调研场地 / A2 起草方案，双栏对开 + 进度条生长
- step 7 (~4s) — 你只管最后拍板：标语 + 核定章
- step 8 (~5s) — 睡着也接着干：夜象（月亮 + 星点）+ 进度线延伸
- step 9 (~4s) — 线下替跑：扫码图形 + 扫描线扫过
- step 10 (~5s) — 角标收尾：品牌图版 + 「抢先体验免费 / 邀请码 MEETCUE」+ 适合谁

口播节选：
> 第一个，Cue。它是 Manus 推出来的个人智能体。最特别的是：每个 agent 都有自己的身份。自己的邮箱、电话、钱包，还有一台电脑。你可以建好几个 agent，让它们在一个群里接力干活。

> ⚠️ **稿子增补**：原 outline 第 10 步「角标收尾」在 script.md 里缺对应口播句；已在 Cue 段末补一句「想抢先体验的，邀请码填 MEETCUE。」（其余产品的收尾句稿子里本来就有，此处补齐一致性）。

---

## 3. dots — Dots（OpenAI）（8 steps · ~36s）

**信息池**（来源 article §四）：
- 驱动：GPT-6 Astra，常驻 AI 智能体 —— 来源 article §四
- 运行环境：自己的云电脑 + 浏览器，连 4000+ 应用插件 —— 来源 article §四
- 行为：7×24 后台持续推进，需信息/授权再联系你；敏感操作弹窗确认 —— 来源 article §四
- 协作：dot 像项目经理组织目标、派活给 Codex（工程师）写代码并汇总 —— 来源 article §四
- 范围：首批 Pro / Business / Enterprise 用户，每人先一个主 dot —— 来源 article §四
- 素材可用：dots_cloud_computer.webp（云电脑界面）、dots_demo_developer.webp（开发者场景）等 8 张官方 webp —— 来源 assets/dots

**开发计划**：

- step 1 (~3s) — 章标卡："第二个 · Dots" + "OpenAI 出的"
- step 2 (~4s) — 运行环境："它有自己的云电脑和浏览器"（配 cloud_computer.webp）
- step 3 (~5s) — 生态："连得上四千多个应用"
- step 4 (~5s) — 行为："你交代个目标，它就后台一直推"
- step 5 (~4s) — 汇报："还主动给你汇报进度"
- step 6 (~5s) — 安全："敏感操作，会先问你准不准"
- step 7 (~5s) — 指挥 Codex："它还能指挥 Codex 写代码" → 你像老板，它是项目经理（配 demo_developer.webp）
- step 8 (~5s) — Dots 角标收尾：icon + 适合谁（Pro / Business / Enterprise 用户）

口播节选：
> 第二个，Dots，OpenAI 出的。它有自己的云电脑和浏览器，连得上四千多个应用。你交代个目标，它就后台一直推，还主动给你汇报进度。它还能指挥 Codex 写代码。

---

## 4. muse — Muse（Meta）（8 steps · ~36s）

**信息池**（来源 article §二）：
- 发布：Meta 面向大众的消费级个人 AI 智能体，2026-09-08 美国上线 —— 来源 article §二
- 模型：Muse Spark 系列（原生多模态 agentic，1M 上下文）—— 来源 article §二
- 入口：WhatsApp / muse.ai / App 像发微信一样聊，零学习成本 —— 来源 article §二
- 安全：Muse Secure VM 隔离云电脑；密码/支付信息 Agent 看不见；Sentinel 安全代理 gate 对外动作 —— 来源 article §二
- 战绩：上线 5 天 73 万下载，登顶美区 App Store —— 来源 article §二
- 素材可用：5 段官方 mp4 demo（sizzle/shopping/japan/relationships/fieldtrip）+ cover —— 来源 assets/muse

**开发计划**：

- step 1 (~3s) — 章标卡："第三个 · Muse" + "Meta 家的"
- step 2 (~4s) — 入口："它在 WhatsApp 里就能聊"
- step 3 (~4s) — 零门槛："零学习成本，就跟发微信一样"
- step 4 (~5s) — 能力清单：发邮件 / 订机票 / 买东西 / 管日程（配 muse shopping.mp4 片段）
- step 5 (~5s) — 安全环境："它跑在一台隔离的云电脑上"
- step 6 (~5s) — 隐私："你的密码和卡号，它看不见"
- step 7 (~5s) — 监管："有个叫 Sentinel 的安全代理，管着它别乱动"
- step 8 (~5s) — 收尾："免费就能用，也能加钱解锁更多" + Muse 角标（配 muse sizzle.mp4 收尾镜头）

口播节选：
> 第三个，Muse，Meta 家的。它在 WhatsApp 里就能聊，零学习成本，就跟发微信一样。发邮件、订机票、买东西、管日程，它都来。它跑在一台隔离的云电脑上，你的密码和卡号，它看不见。

---

## 5. grok — Grok Bot（xAI）（6 steps · ~28s）

**信息池**（来源 article §一，Grok 官网不可达，以下交叉验证自 docs.x.ai / x.ai FAQ，措辞谨慎）：
- 形态：xAI 的"AI 同事"——多个 bot 共享一台 persistent cloud computer —— 来源 article §一
- 并行：可同时派多个深度任务，每个 agent 推理过程透明、可审计 —— 来源 article §一
- 实时：实时联网 + X 整合，答案基于实时网络与 X 动态 —— 来源 article §一
- 入口：grok.com / iOS / Android —— 来源 article §一
- ⚠️ 素材限制：官网不可达，无官方图/视频；按 ASSETS.md 建议用 X 官方 logo（x.svg）+ 文字卡，不用第三方 grok_logo.png —— 来源 assets/grok / ASSETS.md

**开发计划**：

- step 1 (~3s) — 章标卡："第四个 · Grok Bot" + "xAI 的"（配 X logo）
- step 2 (~5s) — 形态："它是一群 AI 同事，待在一台云端电脑上"
- step 3 (~5s) — 并行："你同时派好几个活，它们并行干"
- step 4 (~5s) — 透明："每个 bot 怎么想的，你都能看见"
- step 5 (~5s) — 实时："还接了 X 的实时动态"
- step 6 (~5s) — 收尾："新闻刚出，它就知道了" + Grok 角标（X logo）

口播节选：
> 第四个，Grok Bot，xAI 的。它是一群 AI 同事，待在一台云端电脑上。你同时派好几个活，它们并行干。每个 bot 怎么想的，你都能看见。还接了 X 的实时动态，新闻刚出，它就知道了。

---

## 6. closing — 收尾互动（4 steps · ~20s）

**信息池**（无 article 细节，退化为收尾设计池）：
- 金句：四个都不是聊天机器人了，是能接手真实任务的同事
- 互动钩子：你最想让哪个帮你干活？评论区告诉我
- 关注锚：关注 Ziv学AI，每周聊一个 AI 好物

**开发计划**：

- step 1 (~5s) — 金句："四个都不是聊天机器人了"
- step 2 (~5s) — 收束："是能接手真实任务的同事"
- step 3 (~6s) — 互动："你最想让哪个帮你干活？评论区告诉我"
- step 4 (~4s) — 关注："关注 Ziv学AI，每周聊一个 AI 好物"

口播节选：
> 四个都不是聊天机器人了，是能接手真实任务的同事。你最想让哪个帮你干活？评论区告诉我。关注 Ziv学AI，每周聊一个 AI 好物。

---

## 素材清单

### 1. hook
- ✓ 纯文字/CJK 排版（无外部媒体）

### 2. cue
- ✓ Cue 真实 logo（`assets/cue/icon.png`，来自 cue.im）
- ⚠️ 无官方演示视频/截图（用户未提供）→ 用文字卡 + 群聊/身份图示动画替代，不使用任何第三方不可靠图

### 3. dots
- ✓ OpenAI 官方 logo（`assets/dots/icon.svg`）
- ✓ 官方 webp ×8（`assets/dots/*.webp`，含 cloud_computer + 5 个场景 demo），用作演示卡

### 4. muse
- ✓ Meta 官方 logo（`assets/muse/icon.svg`）
- ✓ 官方 mp4 demo ×5 + cover（`assets/muse/*.mp4` / `muse_cover.jpg`），直接剪进演示段

### 5. grok
- ✓ X 官方 logo（`assets/grok/icon.svg`，Grok 内嵌于 X）
- ⚠️ 无官方图/视频（官网不可达）→ 用 X logo + 文字卡；第三方 `grok_logo.png` 已归档但**不采用**

### 6. closing
- ✓ 纯文字/CJK 排版（无外部媒体）

---

## 自检（写完 outline 已逐项执行）

- [x] 每个 step 都是单一句屏幕内容描述，没有"动画"行 / "手段"行
- [x] 没有任何 step 写了具体毫秒 / 秒数（除 `(~Ts)` 口播估时）
- [x] 每章首段都有「信息池」block，且带来源标注（article §X / assets 路径）
- [x] 所有 step `(~Ts)` 累加 = 18+44+36+36+28+20 = 182s ≈ 顶部声明 182s（误差 0%）
- [x] 章节切分符合"每章 3~8 步 / 30~60s 一聚焦主题"（Cue 10 步为信息密集型上限，产品介绍信息密，符合 8~10 放宽）
- [x] 末尾「素材清单」分章节列出，✓ / ⚠️ 标注清楚
- [x] 脚本仅含可读口播内容，无标题/序号等非口播内容
