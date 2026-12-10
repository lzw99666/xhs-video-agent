import { DocStack, ListStack, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/** 04 · 主体三：视频交给 yt-dlp（4 步） */
export default function Part3({ step }: ChapterStepProps) {
  return (
    <div className="x11-scene stage-3band">
      <div className="band-top x11-top">
        <div className="x11-kick">视频 · 04</div>
        <h2 className="x11-h">
          {step === 0 ? (
            <>第三个 · <em>yt-dlp</em></>
          ) : step === 1 ? (
            <>只拿字幕，不下视频</>
          ) : step === 2 ? (
            <>装 + 跑</>
          ) : (
            <>你拿到的是 srt</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <ListStack
            items={[
              { label: "画面", value: "要看完" },
              { label: "声音", value: "要听完" },
              { label: "字幕", value: "能直接读" },
            ]}
            activeIndex={2}
          />
        ) : step === 1 ? (
          <ListStack
            items={[
              { label: "视频本体", value: "不下" },
              { label: "字幕文件", value: "只要" },
            ]}
            activeIndex={1}
          />
        ) : step === 2 ? (
          <div className="x11-term-panel">
            <Terminal
              title="shell · 装 + 跑"
              lines={[
                "pip install -U yt-dlp",
                'yt-dlp --skip-download --write-auto-subs "网址"',
              ]}
            />
            <div className="x11-term-note">
              <span>
                → 字幕落在当前文件夹，<b>srt</b> 格式
              </span>
              <span>→ 视频本体一个字节都没下</span>
            </div>
          </div>
        ) : (
          <DocStack label="一行一句话，前面带时间码" />
        )}
      </div>

      <div className="band-foot x11-foot">
        <span>
          {step === 0
            ? "讲座没有文字，但有字幕"
            : step === 1
              ? "几十 MB 变几十 KB"
              : step === 2
                ? "--sub-langs 指定语言"
                : "纯文本，丢给模型就能总结"}
        </span>
        <span className="x11-src">
          {step === 2 ? "PyPI · yt-dlp" : "来源：yt-dlp 官方文档"}
        </span>
      </div>
    </div>
  );
}
