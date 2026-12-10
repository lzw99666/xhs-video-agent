# 让 AI 的手落到浏览器上：playwright-skill 拆解

浏览器自己打开，填完表，点了提交，还截了图。写这段代码的不是人，是 AI。

问题是，AI 一直会写浏览器脚本，却常常跑不起来。它当场写的那段代码，第一行就卡在找不到依赖包；就算跑起来，也常因为页面改了一个按钮的字，第二天全线报错。`lackeyjb/playwright-skill` 补的就是这一段：它不是一个新框架，而是一份给 agent 读的说明书，加一个能把脚本跑起来的执行器。

说明书叫 `SKILL.md`，215 行（163 行有效代码，7.56 KB）。它规定了遇到网页先干什么：先探本机正在跑的服务，再写脚本，再核对结果。执行器叫 `run.js`，96 行。它的作用很朴素——启动脚本时把自己的 `node_modules` 注入 `NODE_PATH`，于是脚本永远能找到 Playwright，不管你在哪个目录下执行。它还支持 `-e` 直接跑一段内联代码，`PW_SCRIPT_DIR` 把写好的脚本存下来（同名自动加时间戳）。

整个仓库只有 33 项。除了上面两个，还有一份 16.5 KB 的 `API_REFERENCE.md`（平时不加载，需要时才读）和 `lib/helpers.js` 六个函数：探端口、加请求头、启浏览器、建上下文、关 Cookie 弹窗、截图。

找元素这条规矩值得单独说。它要求按人看得见的东西找：`getByRole` → `getByLabel` → `getByText` → `getByTestId`，而不是脆弱的 CSS 或 XPath。Playwright 官方文档的 Best Practices 给的是同一个建议——测用户看得见的行为，优先 user-facing 属性；Locators 文档里推荐的七个内置定位器也是这一路。差别在于，官方建议是写给人看的，这个技能把它写成了给 agent 的硬规矩，并且默认让浏览器可见（`headless: false`），你可以看着它点。

它也有明确的边界。README 自己写：只做交互浏览，用微软官方的 `@playwright/cli`；要工具式的浏览器控制与可访问性快照，用 `playwright-mcp`；只有当"自动化脚本本身就是你要留下的东西"时，才用这个项目——code-first。

数据：3,354 star、265 fork、26 commits、9 个 release，最新 v5.0.0，MIT，100% JavaScript。安装两步：`npx skills add lackeyjb/playwright-skill`，再在技能目录 `npm run setup`；需要 Node 20 以上。

所以它没让 AI 变聪明，只是让手能落地。会写不等于会跑，中间差的那一层，就是这个项目。
