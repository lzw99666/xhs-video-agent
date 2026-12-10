# 发布物料 · exp11（B 组 · 工具盘点型）

> 状态：**停在 awaiting_publish**（本会话未发布，未调用任何 MCP 写接口）
> 闸门：`validate.ps1 -NoteType video` 结果见交付说明

## 标题（≤20 字）

`3 个免费工具，把资料喂给 AI`（16 字）

备选：
- `PDF 喂不进 AI？三个命令解决`（16 字）
- `三个免费工具，把资料变纯文本`（15 字）

## 正文

把 PDF 复制进对话框，表格散了、公式丢了、页眉页脚全混在一起。为什么？

因为 PDF 存的是排版，不是文字；网页存的是整个页面，不是正文。模型要的是文字，你给它的是版式。

三个免费命令行工具，按资料类型各管一段：

一、文档 → markitdown（微软开源，MIT）
pip install 'markitdown[all]'
markitdown 报告.pdf -o 报告.md

二、网页 → trafilatura（去导航、去广告，只留正文）
pip install trafilatura
trafilatura -u "网址"

三、视频 → yt-dlp（只拿字幕，不下视频）
pip install -U yt-dlp
yt-dlp --skip-download --write-auto-subs --sub-langs "zh.*,en.*" "网址"

三条命令都只要 Python 环境，装一次就够；转出来的是 md / txt / srt，都是纯文本。

但转完别整份塞进去：先挑出跟问题相关的那几段再喂——工具解决格式，解决不了长度。

我是 Ziv，非科班自学 AI。AI 这么大，一次啃一口。

## 标签（4 个，走 tags[] 参数，正文不手写 #；与 exp10 完全同序）

1. `AI工具`
2. `AI学习`
3. `大模型`
4. `效率工具`

## 来源标注（画面 band-foot 已标；正文按平台规则不放外链）

- github.com/microsoft/markitdown（MIT）
- trafilatura · PyPI / readthedocs（Apache-2.0，v2.3.1）
- yt-dlp · PyPI / GitHub（Unlicense）
- 命令逐字核对时间：2026-10-24

## 交付校验点

- 成片：`exp11-presentation/exp11-presentation-final.mp4`（152s / 1080×1440 / h264+aac）
- 封面：`cover-exp11-style1.png`（1080×1440，与 exp10 同模板，仅标题不同）
- 预测：`predictions/2026-10-24_1050d15c7f35_texttools-exp11.md`（哈希锁已登记）
- 发布顺序建议：本篇**后发**（A 组发布后 ≥2h）
