---
name: redbook-creator-publish
description: Draft RedNote/Xiaohongshu-style posts, plan accompanying images, and prepare a publish package with human approval gates. Use when creating or publishing Xiaohongshu content.
source: https://lobehub.com/skills/rov639-skillhub-redbook-creator-publish (v1.0.0, 2026-09-23)
---

# RedNote Creator and Publish Workflow

Use this skill to draft RedNote/Xiaohongshu-style posts, plan accompanying images, and prepare a publish package. Publishing or account actions require explicit human confirmation.

## Environment Checks

```shell
python3 --version
python3 -c "import playwright" 2>/dev/null && echo "Playwright installed" || echo "Playwright missing"
which ffmpeg || true
```

## Workflow

### 1. Pick the Topic

If the user provides a topic, use it. If not, research current AI/tool/productivity topics and present options before drafting.

### 2. Draft the Post

Create:

- a title under 20 Chinese characters when targeting RedNote;
- a strong opening hook;
- 3 to 6 short sections;
- practical takeaways;
- image/card suggestions;
- hashtags.

### 3. Image Plan

For each image, define:

- purpose,
- card text,
- visual style,
- aspect ratio,
- source or generation prompt.

### 4. Publish Package

Return a structured package with title, body, image list, hashtags, first comment, and risks.

## Guardrails

- Do not log into RedNote or publish without explicit confirmation.
- Do not invent personal experience, numbers, screenshots, or platform results.
- Keep generated images and claims reviewable before upload.

## 与本地工具衔接（部署方补充说明）

- 发布环节：通过 xiaohongshu-mcp 连接器（http://localhost:18060/mcp）调用 `publish_content` 工具，参数 title(≤20字)/content(不含#标签)/图片绝对路径列表/tags 数组
- 服务未启动时先跑 `D:\workbuddy_project\video\mcp\start-mcp.ps1`；首次使用先扫码登录：运行 `D:\workbuddy_project\video\mcp\xiaohongshu-login.exe` 或调用 MCP 的 `get_login_qrcode`
- 账号人设、选题策略、养号规则以 `D:\workbuddy_project\video\account.md` 为准，每次创作前必读
- 发布成功后回写 `D:\workbuddy_project\video\log.md`
