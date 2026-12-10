# article.md · exp11 素材（三个命令行工具，把资料转成 AI 能读的文字）

> 本文是口播稿的素材底本，不是发布正文。命令来自 S1~S6 官方文档，逐字核对。

## 一、问题不在模型，在格式

把 PDF 里的字复制进对话框，通常得到三种垃圾：表格散了、公式丢了、页眉页脚和页码混进正文。网页更糟——「存为文本」会把导航栏、广告位、推荐位一起存下来。

原因很简单：PDF 存的是**排版结果**，记录「这个字画在纸上的哪个坐标」，不是「这句话属于哪一段」；网页存的是**整个页面**，正文只是其中一块。模型要的是文字，你给它的是版式。

## 二、文档：markitdown

微软开源的 markitdown，做的事就一件：把各种文件转成 Markdown。安装一行：

```
pip install 'markitdown[all]'
```

用法也是一行：

```
markitdown path-to-file.pdf -o document.md
```

支持 PDF、PowerPoint、Word、Excel、图片（含 OCR）、音频（转写）、HTML、CSV/JSON/XML、ZIP、YouTube URL、EPub 等，要求 Python 3.10 到 3.14，MIT 许可。

边界：输出质量取决于源文件，扫描件靠 OCR 不保证识别正确；它不做版面还原，只把能读的字按顺序交出来。

## 三、网页：trafilatura

trafilatura 专抽「网页正文」，目标是避开页眉页脚这类重复元素的噪音，同时给出标题、作者、日期等元数据。

```
pip install trafilatura
trafilatura -u "https://example.org/article"
```

默认输出就是纯文本；想要带格式，加 `--markdown` 或 `--output-format markdown`。批量时把链接写成列表文件，用 `-i` 输入、`-o` 输出到目录。

## 四、视频：yt-dlp

yt-dlp 是命令行音视频下载器，但它可以**只取字幕、不下视频**：

```
pip install yt-dlp
yt-dlp --skip-download --write-auto-subs --sub-langs "zh.*,en.*" --convert-subs srt "视频地址"
```

`--skip-download` 不下载视频本体；`--write-auto-subs` 写自动字幕；`--sub-langs` 指定语言（支持正则）；`--convert-subs srt` 转成 srt。得到的是一行行带时间码的纯文本。

边界：只对公开、本身带字幕的讲座和课程用；字幕版权归原作者，仅作个人学习。

## 五、三个工具之外的那一步

转成文本只是第一步。转完别整份塞进去：先挑出跟问题相关的那几段，再贴给模型。

## 六、边界

- 命令以 2026-10 的官方文档为准；
- 三个工具许可证分别为 MIT / Apache-2.0 / Unlicense。
