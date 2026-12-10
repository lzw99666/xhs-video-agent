# 状态

> 本文件由 `/cheat-status` 维护——每次跑 status 都会更新。手改无意义。

---

**最近更新**: 2026-10-17
**模式**: cold-start（校准池 0 篇，未解锁 bump）
**内容形态**: video（全站视频化，`rubric_form_mismatch=true` 为正常状态）
**当前 rubric**: v0
**校准样本**: 0 / 5（解锁第一次 bump 的门槛）

---

## 进度条

```
[░░░░░░░░░░░░░░░░░░░░] 0 / 30 → SQLite 升级建议门槛
[░░░░░░░░░░░░░░░░░░░░] 0 / 5  → 脱离 cold-start 门槛
```

## 🎬 待办

- **逾期 retro**：ep01 superpowers / ep02 mattpocock —— 7d 数据已由人工截图回填（10-17），可跑「复盘」；ep03 token / ep04 prompt 的 retro 暂缓（笔记已收回，待重发后重新计时）
- **逾期快照 2 条**：`snap-ep03-24h`、`snap-ep04-24h` —— 随重发一并重置
- ep01 / ep02 的 T+7d 数据已于 10-17 由人工截图回填进 `log.md`（原「待回填」项关闭）
- 已发 2 篇（10-10，第 1/2 篇）无预测档案 → 不参与校准，仅作账号 baseline 锚点

## 🔥 候选池

- `candidates.md`（根目录）已有条目：`tok-7a3c9e1b2f04`（已用，第 5 篇）、`pmt-4d8e2a6c9b71`（已用，第 6 篇）
- 想扩充 → 说 `抓热点`；想手动建池 → 编辑 `candidates.md`

## 📈 健康度

- `rubric_notes.md`: 健康（v0 等权）
- `hooks_installed`: ❌（本环境无 Claude Code hook，预测不可变性靠 `.cheat-state.json` 哈希锁 + 人工遵守）
- external audit configured: ❌
- benchmark_status: pending
- 已发布：**6 篇**（第 1~6 篇，2026-10-10 ~ 10-13）；其中**第 5/6 篇因配音问题已于 2026-10-17 被所有者手动收回**，重配音版成片已就绪、待重发 → 当前**在架 4 篇**

## 下一步建议

1. 跑 ep01 / ep02 的「复盘」（7d 数据已回填）→ 校准池脱离 0；ep03 / ep04 待重发后重新计时
2. 恢复心跳 → 自动回收逾期快照
3. 下一篇 → `启动预测` 落盘后才许发布（发布前过 `tools\gate\validate.ps1`）

完整 cheat 流程见 `CHEAT-WORKFLOW.md`；主运营流程见 `WORKFLOW.md`。
