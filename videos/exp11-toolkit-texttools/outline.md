# outline.md · 分镜大纲（exp11 · 5 章 21 步 · B 组工具盘点型）

> 竖版 1080×1440（`--ratio=3:4`），主题 `warm-keynote`（暖米底 `#f5efe1` / 墨棕字 `#43302b` / teal 强调 `#14b8a6`）。
> 结构骨架（与 exp10 完全同形）：**钩子 3 拍 → 主体 3 段（5 / 5 / 4 拍）→ 结尾回收 4 拍**。
> 版式统一走 `.stage-3band`：`band-top` 钩子行 / `band-main` 主视觉 ≥55% / `band-foot` 注释行。
> 阅读保护：全片 `GAP=1.5s`；**命令只上画面、不进口播**（避免 TTS 读坏参数），口播只描述「敲什么、会发生什么」。
> 转场：同章内「同窗口内容重绘」（110ms 终态）；跨章「整体上移 24px + 淡入」。
> `beats.json` 为排布计划版（估时按 4.51 字/秒，取自 ep08 Kokoro 实测），出片后以 `raw\marks.json` 为唯一时间基准。
> 每步必挂 ≥1 个 `components/viz` 具象元素；3:4 舞台**不单挂** `BarChart` / `CardGrid`（填充率仅 35~40%，ep09 实测）。

## 01 · 钩子：复制进对话框，全散了（hook）｜3 步

**叙事衔接**：开场钩子。用「PDF 复制进对话框，表格散了、公式丢了」这个所有人都遇到过的动作，把问题从「模型不行」挪到「格式不对」。

**信息池**
- 现象：PDF 复制 → 表格散 / 公式丢 / 页眉页脚混入（facts §一）
- 根因：PDF 存排版结果，网页存整个页面 —— facts §一
- 承诺：三个免费命令行工具，还原成纯文本 —— facts §2.1~2.3

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「复制进对话框，全散了」；中部三行：PDF·表格散公式丢 / 网页·一半是广告 / 视频·根本没文字（首行点亮）；底部留白 | ListStack | 三行自上而下落位，首行压亮 | 行 1 → 行 2 → 行 3 | 1.5s |
| 2 | 顶部「PDF 存的是排版，不是文字」；中部一叠文档，标签「坐标，不是段落」；底部「网页存的是整个页面」 | DocStack | 文档堆自下方升起落位，标签压上 | 文档堆 → 标签 | 1.5s |
| 3 | 顶部「三个免费命令行工具」；中部三行：文档→markitdown / 网页→trafilatura / 视频→yt-dlp（首行点亮）；底部「都能一行装、一行跑」 | ListStack | 三行落位，首行点亮 | 行 1 → 行 3 | 1.5s |

## 02 · 主体一：文档交给 markitdown（part1）｜5 步

**叙事衔接**：本章承接「为什么会散」——因为 PDF 存的是坐标。第一步先把文档变成带结构的纯文本；这是三个工具里覆盖面最广的一个。

**信息池**
- 归属：微软开源，MIT，Python 3.10–3.14 —— facts §2.1（S1 / S2）
- 安装（逐字）：`pip install 'markitdown[all]'` —— facts §2.1（S1 / S2）
- 用法（逐字）：`markitdown path-to-file.pdf -o document.md` —— facts §2.1（S1）
- 支持：PDF / Word / PPT / Excel / 图片 OCR / 音频转写 / HTML / CSV / ZIP / YouTube / EPub —— facts §2.1（S1）
- 边界：不保证扫描件、不做版面还原 —— facts §2.1（S1）

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「第一个 · markitdown」；中部一扇仓库页窗（GitHub · microsoft/markitdown），首行高亮；底部来源 `MIT · 微软开源` | BrowserWindow | 窗口自下方升起落位，首行压亮 | 窗口 → 首行 | 1.5s |
| 2 | 顶部「它吃这些格式」；中部四行：PDF / Word / PPT / Excel（首行点亮）；底部「图片里的字也能试着抽」 | ListStack | 四行依次落位，首行点亮 | 行 1 → 行 4 | 1.5s |
| 3 | 顶部「装：一行」；中部终端窗，一行命令 `pip install 'markitdown[all]'`；底部「Python 3.10 起」 | Terminal | 终端窗落位，命令行自左打亮 | 终端 → 命令行 | 1.5s |
| 4 | 顶部「跑：也是一行」；中部终端窗，命令 `markitdown 报告.pdf -o 报告.md`；底部「-o 就是写到哪个文件」 | Terminal | 同窗口内容重绘，末段参数高亮 | 命令 → `-o` 段 | 1.5s |
| 5 | 顶部「它还你什么」；中部三行：标题 / 列表 / 表格（首行点亮）；底部「保住结构，比纯复制强」 | ListStack | 三行落位，首行点亮 | 行 1 → 行 3 | 1.5s |

## 03 · 主体二：网页交给 trafilatura（part2）｜5 步

**叙事衔接**：本章承接「文档解决了，网页呢」——网页存的是整个页面，正文被导航和广告埋住；这一步是把正文单独捞出来。

**信息池**
- 定位：专抽正文，避开页眉页脚噪音，附标题/作者/日期 —— facts §2.2（S3）
- 安装（逐字）：`pip install trafilatura` —— facts §2.2（S3）
- 用法（逐字）：`trafilatura -u "https://…"` —— facts §2.2（S4）
- 默认输出纯文本；`--markdown` 可带格式 —— facts §2.2（S4）
- 批量：`-i` 列表文件、`-o` 输出目录 —— facts §2.2（S4）

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「第二个 · trafilatura」；中部一扇网页窗，高亮行标「导航 · 广告 · 推荐位」；底部「整页存下来，正文被埋在中间」 | BrowserWindow | 窗口落位，高亮行压亮 | 窗口 → 高亮行 | 1.5s |
| 2 | 顶部「它只留正文」；中部一枚放大镜，镜内四行、第三行点亮；底部「菜单、评论、推荐位都扔掉」 | Magnifier | 镜面自左下推入，第三行点亮 | 镜面 → 第三行 | 1.5s |
| 3 | 顶部「装：一行」；中部终端窗，`pip install trafilatura`；底部「无多余依赖」 | Terminal | 终端窗落位，命令行打亮 | 终端 → 命令行 | 1.5s |
| 4 | 顶部「跑：跟一个网址」；中部终端窗，`trafilatura -u "https://…"`；底部「默认就打印纯文本」 | Terminal | 同窗口重绘，`-u` 段高亮 | 命令 → `-u` 段 | 1.5s |
| 5 | 顶部「顺手给你三样」；中部一叠文档，标签「标题 · 作者 · 日期」；底部「做笔记够用了」 | DocStack | 文档堆落位，标签压上 | 文档堆 → 标签 | 1.5s |

## 04 · 主体三：视频交给 yt-dlp（part3）｜4 步

**叙事衔接**：本章承接「文档和网页都有工具，视频呢」——视频没有文字，最省事的是取字幕，而且不用下视频本体。

**信息池**
- 安装（逐字）：`pip install yt-dlp` —— facts §2.3（S5）
- 只下字幕：`--skip-download` + `--write-auto-subs` —— facts §2.3（S5 / S6）
- 语言：`--sub-langs`（支持正则）；格式：`--convert-subs srt` —— facts §2.3（S5）
- 边界：公开、本身带字幕的讲座；版权归原作者，仅个人学习 —— facts §2.3

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「第三个 · yt-dlp」；中部三行：画面·要看完 / 声音·要听完 / 字幕·能直接读（末行点亮）；底部「讲座没有文字，但有字幕」 | ListStack | 刻度自左向右点亮，停在首档 | 刻度 1 → 刻度 3 | 1.5s |
| 2 | 顶部「只拿字幕，不下视频」；中部两行：视频本体→不下 / 字幕文件→只要（末行点亮）；底部「几十 MB 变几十 KB」 | ListStack | 两行落位，末行压亮 | 行 1 → 行 2 | 1.5s |
| 3 | 顶部「装 + 跑」；中部命令面板（终端 + 两行「敲完会发生什么」）两行：`pip install -U yt-dlp` / `yt-dlp --skip-download --write-auto-subs "网址"`；底部「--sub-langs 指定语言」 | Terminal | 终端落位，两行依次打亮 | 行 1 → 行 2 | 1.5s |
| 4 | 顶部「你拿到的是 srt」；中部一叠文档，标签「一行一句话，前面带时间码」；底部「纯文本，丢给模型就能总结」 | DocStack | 文档堆落位，标签压上 | 文档堆 → 标签 | 1.5s |

## 05 · 结尾：按类型选，转完挑着喂（ending）｜4 步

**叙事衔接**：本章承接「三个都装好了，然后呢」——三个工具是并列的，按资料类型挑一个；转完还要挑着喂，不然等于把问题从「格式」搬到「太长」。

**信息池**
- 清单：markitdown / trafilatura / yt-dlp —— 第 2~4 章复述
- 许可证：MIT / Apache-2.0 / Unlicense（都免费）—— facts §一
- 动作：先挑相关段落再喂 —— 与 exp10「先筛」同一口径
- 回收：格式不是障碍（呼应 01 章）

| step | 画面 | 元素 | 转场 | 视觉焦点 | 保护 |
|---|---|---|---|---|---|
| 1 | 顶部「三个都免费」；中部三行：markitdown / trafilatura / yt-dlp（首行点亮）；底部「GitHub、PyPI 搜名字就能装」 | ListStack | 三行落位，首行点亮 | 行 1 → 行 3 | 1.5s |
| 2 | 顶部「转完别整份塞」；中部一枚放大镜，镜内四行、一行点亮；底部「先挑相关的那几段」 | Magnifier | 镜面推入，命中行点亮 | 镜面 → 命中行 | 1.5s |
| 3 | 顶部「按类型选一个」；中部三节竖排：文档 / 网页 / 视频，末节点亮；底部「三个不用都装」 | PipelineFlow | 三节自上而下点亮 | 节点 1 → 节点 3 | 1.5s |
| 4 | 顶部「回到开头那堆资料」；中部一枚大环，环心「格式不是障碍」+ 副标「先转文字，再喂给它」 | LoopArrow | 环自绘一圈，环心字落定 | 环 → 环心 → 副标 | 1.5s |

---

## 素材清单

### 全局
- ✓ 主题 `warm-keynote`（scaffold 内置）
- ✓ 中文字体 NotoSansSC-VF（本机已装；`fonts.css` 外链需注释）
- ✓ 无真人素材、无位图、无 logo —— 全片纯 SVG + 文字

### 01 hook
- ✓ ListStack / DocStack

### 02 part1
- ✓ BrowserWindow / ListStack / Terminal
- ✓ 命令逐字：`pip install 'markitdown[all]'` / `markitdown 报告.pdf -o 报告.md`（facts §2.1）

### 03 part2
- ✓ BrowserWindow / Magnifier / Terminal / DocStack
- ✓ 命令逐字：`pip install trafilatura` / `trafilatura -u "https://…"`（facts §2.2）

### 04 part3
- ✓ ListStack / Terminal（套满高命令面板）/ DocStack
- ✓ 命令逐字：`pip install -U yt-dlp` / `yt-dlp --skip-download --write-auto-subs "网址"`（facts §2.3）

### 05 ending
- ✓ ListStack / Magnifier / PipelineFlow / LoopArrow
