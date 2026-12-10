# Agent 产品推荐视频素材清单

抓取日期：2026-10-10。目录：`D:\video_project\agent-video-assets\`

## 网络实测结论（给 WorkBuddy 的说明）
- grok.com / x.ai / muse.ai 官网：本机直连与浏览器均超时，**无法抓官方图**。
- openai.com 公告页：可抓（正文+全部配图已下载）。
- about.fb.com（Meta 官方新闻室）：可抓（Muse 正文+官方 demo 视频已下载）。
- grok-cn.com：第三方镜像介绍页，可抓（logo+文案，**非官方源，引用需谨慎**）。
- unpkg.com（simple-icons）：可抓品牌矢量图标。

---

## 1. Meta Muse（素材全部来自官方新闻稿，可放心引用）

来源：https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/ （2026-09-08）

**定位**：全球首个"为每个人打造"的个人 AI Agent，主打安全/私密/人人会用。

**核心卖点**：
- 不只回答问题，而是"真的干活"：发邮件、订行程、开浏览器填表单、代谈价格
- 运行在 **Muse Secure VM**（专属云端虚拟机），代理和数据都关在里面
- 内置 **Sentinel 安全代理**：Muse 的任何对外动作须经 Sentinel 批准
- Muse 看不到你的密码和支付信息；敏感操作（发邮件/付款）先征求同意；有完整审计轨迹
- 记忆能力：只提过一次的事也记得（如朋友忌口），会主动建议
- 支付：Link（Stripe）一次性虚拟卡 + 首个带购物保障的 AI agent；即将支持 Shop Pay、1Password
- 交互即聊天：Muse App 或 WhatsApp 里像发消息一样用
- 模型：Muse Spark（Meta 最强 agent 模型）
- 定价/范围：美国 iOS/Android/muse.ai 陆续开放，大部分功能免费，高级功能订阅

**视频 demo（官方 mp4，横屏，直接剪进视频）**：
| 文件 | 内容 |
|---|---|
| muse/muse_sizzle.mp4 (19MB) | 官方宣传片，开场首选 |
| muse/muse_shopping.mp4 (13MB) | 卖车/比价购物场景 |
| muse/muse_japan.mp4 (5MB) | 旅行规划场景（日本行程） |
| muse/muse_relationships.mp4 (4MB) | 人际/邀请场景（记得忌口等） |
| muse/muse_fieldtrip.mp4 | 户外活动场景（如下载不完整可弃用） |
| muse/muse_cover.jpg | 官方封面图 |

图标：icons/meta.svg（Meta 官方 logo 矢量）

---

## 2. OpenAI dots（素材全部来自官方公告，可放心引用）

来源：https://openai.com/index/introducing-dots/ （2026-09-29）

**定位**：常驻的"全能个人 agent 团队"，一个 dot = 一个懂你的数字分身。

**核心卖点**：
- 基于 **GPT-6 Astra**，每个 dot 有**自己的云电脑+浏览器**，7×24 工作
- 插件生态连接 **4000+ 应用**
- 多渠道触达：ChatGPT、Slack、Teams（短信在路上），上下文跨渠道打通
- "你的延伸"：越用越懂你的偏好和标准，主动交付"按你的方式做完的活"
- 官方五个场景 demo：开发者收 PR、产品发布改稿、科学家更新论文、销售更新方案、创作者剪内容
- 安全：proactive research 只读权限、Custom Rules 审批、auto-review、敏感操作（改密码）永远归人
- 企业向：specialist dots（独立身份/权限）+ Microsoft Agent 365 集成
- 定价：Pro / Business Premium 含首个 dot 不加价；对话不占 ChatGPT 用量；Enterprise beta

**图片（官方 webp，已按用途命名，dots/ 目录）**：
| 文件 | 内容 |
|---|---|
| dots_hero.webp | 公告头图 |
| dots_frontier.webp | "frontier intelligence" 主视觉 |
| dots_cloud_computer.webp | dot 的云电脑界面 |
| dots_demo_developer.webp | 开发者场景配图 |
| dots_demo_launch.webp | 产品发布场景配图 |
| dots_demo_scientist.webp | 科研场景配图 |
| dots_demo_sales.webp | 销售场景配图 |
| dots_demo_creator.webp | 创作者场景配图 |

图标：icons/openai.svg（OpenAI 官方 logo 矢量）

---

## 3. xAI Grok（⚠️ 官网不可达，以下来自第三方镜像+媒体交叉，引用需标注"据公开资料"）

来源：grok-cn.com（第三方介绍页，非官方）；InfoQ/AWS 博客报道（Grok Skills、Grok 4.6/4.7 上架 Bedrock）

**定位**：马斯克 xAI 出品，"理解宇宙的 AI"，主打实时性+个性幽默+推理。

**可讲的点（建议措辞谨慎）**：
- 实时接入 X 平台数据，DeepSearch 多源综合分析
- Think / Big Brain 深度推理模式；AIME/PhD 级基准表现
- Aurora 图像生成；多模态文档理解（PDF/图/视频输入）
- Grok Code Fast 被 Cursor/Copilot 等集成
- 版本线：Grok 4.3（2026-04，百万 token 上下文+文档生成）；报道提到 4.6/4.7（500K 上下文，$2/$6 每百万 token）
- 全平台：Web/iOS/Android + X 内嵌 + 特斯拉车机
- 订阅：SuperGrok 约 $30/月（据第三方）

**素材现状**：
- icons/grok_logo.png（来自第三方镜像站 logo.png，非官方源，建议视频里用文字卡+X logo 代替）
- icons/x.svg（X 平台矢量 logo，可用）
- **无官方图片/视频 demo**。替代方案：用产品界面截图（需科学上网时自录）或纯文字动效卡片。

---

## 给 WorkBuddy 的使用建议
1. 每个产品一段独立介绍（不做对比），结构：logo 亮相 → 一句话定位 → 3 个核心卖点 → 官方 demo 画面 → 适合谁/定价一句话。
2. Muse 和 dots 素材充足可直接剪；Grok 段建议用文字卡+口播，避免用不可靠的第三方图。
3. 所有事实表述以本清单来源日期为准（2026-09 发布，距今一个月内，信息新鲜）。
