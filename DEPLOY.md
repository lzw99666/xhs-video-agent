# 小红书自动化 · 部署说明（纯技术，不含个性化）

## 目录结构

```
D:\workbuddy_project\video\
├── mcp\
│   ├── xiaohongshu-mcp.exe      # MCP 服务 v2.5.5（已验证可启动，监听 18060）
│   ├── xiaohongshu-login.exe    # 扫码登录工具
│   ├── start-mcp.ps1            # 一键启动+自检脚本
│   └── cookies.json             # 登录态（长期有效，失效重扫）
└── skills\redbook-creator-publish\SKILL.md   # 创作流程 skill
```

> B站线（bilibili-mcp / 18061 / supergateway）已于 2026-10-10 整体下线删除。

## 三步接入

### 1. 启动 MCP 服务（每次开机后执行一次）

```powershell
powershell -File D:\workbuddy_project\video\mcp\start-mcp.ps1
```

看到 "启动成功，HTTP 200" 即可。服务窗口隐藏运行，关掉 IDE 不用关它。

### 2. IDE（Trae）添加自定义 MCP 连接器

设置 → MCP → 创建 → 手动配置，填：

- 类型: streamable HTTP（URL 型）
- URL: `http://localhost:18060/mcp`

连接成功后应能看到 18 个工具（`publish_content`、`search_feeds`、`check_login_status` 等）。

### 3. 首次登录（一次性）

说"检查小红书登录状态，没登录就给我二维码"，或直接双击运行 `mcp\xiaohongshu-login.exe` 扫码。登录态以 cookies 保存在服务侧（`mcp\cookies.json`），长期有效，失效时重复此步。

## 已验证项

- [x] 二进制下载完整（v2.5.5，15.6MB + 10.7MB）
- [x] 服务启动、端口 18060 监听正常
- [x] MCP initialize 握手返回 HTTP 200，注册 18 个工具
- [x] 扫码登录、发布链路实测可用（首篇视频笔记已发布）

## 注意事项

- 服务依赖内置无头浏览器（已自动下载到 `C:\Users\lzw\AppData\Local\xiaohongshu-mcp\browser\`），首次发布时加载稍慢属正常
- 图片参数必须传**绝对路径**
- 标题上限 20 个中文字，正文不要写 # 标签（标签走 tags 参数）
- 个性化内容（人设/选题/养号规则）在 `D:\workbuddy_project\video\account.md`
