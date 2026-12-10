# Tasks — xhs-video-agent 发布

> 依据 `spec.md`。按顺序执行；每项完成即回写状态。

## T1 仓库骨架与资产
- [x] 创建 `publish/xhs-video-agent` 目录树
- [x] 拷入 `tools/`（排除 node_modules、session.json、record.log、_shots）
- [x] 拷入 `docs/` 与 `examples/ep11-sampling/`
- [x] 抽取候选帧并选定 5 帧
- [x] 重命名为 01-hook / 02-sampling / 03-probability / 04-top-p / 05-ending，删除其余候选

## T2 脚本参数化
- [x] `tools/gate/validate.ps1`
- [x] `tools/pipeline/heartbeat.ps1`（去掉对不存在的 tools/model 的依赖）
- [x] `tools/record/record.mjs`（补回 `readdir` 导入）
- [x] `tools/record/shot.mjs`
- [x] `tools/record/build_master.py`
- [x] `tools/record/verify_sync.py`
- [x] `tools/cover/cover.py`
- [x] `tools/metrics/login.js`
- [x] `tools/metrics/pull.js`
- [x] `tools/research/fetch_sources.py`
- [x] 其余 ps1/py 仅改注释路径
- [x] 额外：`check.ps1` / `shots-review.ps1` 放宽工程目录匹配，支持 `presentation-vertical`

## T3 文档脱敏
- [x] `docs/WORKFLOW.md`
- [x] `docs/VIDEO-GUIDE.md`
- [x] `docs/CHEAT-WORKFLOW.md` / `RUBRIC.md` / `LESSONS.md` / `SCRIPT-PATTERNS.md`（已重命名）
- [x] 各文档顶部加来源说明

## T4 模板
- [x] `templates/README.md`
- [x] `templates/account.md`
- [x] `templates/log.md`
- [x] `templates/episode/` 五份骨架

## T5 README 与许可
- [x] `README.md`（13 个章节，含 5 张截图）
- [x] `examples/README.md`
- [x] `LICENSE`（MIT）
- [x] `.gitignore`

## T6 验证
- [x] 敏感词 grep（无真实个人路径 / 账号 / note_id 值）
- [x] `node --check` × 4
- [x] `python -m py_compile` × 6
- [x] PowerShell 语法解析 × 6
- [x] `check.ps1 -ProjectDir examples\ep11-sampling -Gate pre-code` = 0
- [x] 链接与截图存在性检查（5 张 1080×1440 PNG）

## T7 Git 与 GitHub
- [ ] `git init` + 首次 commit
- [ ] `gh auth status`：未登录则输出登录命令；已登录则 `gh repo create xhs-video-agent --public --source=. --push`
- [ ] 回报仓库地址或剩余人工步骤
