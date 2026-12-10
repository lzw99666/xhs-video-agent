import { DocStack, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/** 01 · 钩子：复制进对话框，全散了（3 步） */
export default function Hook({ step }: ChapterStepProps) {
  return (
    <div className="x11-scene stage-3band">
      <div className="band-top x11-top">
        <div className="x11-kick">把资料喂给 AI · 01</div>
        <h2 className="x11-h">
          {step === 0 ? (
            <>复制进对话框，全<em>散了</em></>
          ) : step === 1 ? (
            <>PDF 存的是排版，不是文字</>
          ) : (
            <>三个免费命令行工具</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <ListStack
            items={[
              { label: "PDF · 表格散、公式丢" },
              { label: "网页 · 一半是广告" },
              { label: "视频 · 根本没有字" },
            ]}
            activeIndex={0}
          />
        ) : step === 1 ? (
          <DocStack label="坐标，不是段落" />
        ) : (
          <ListStack
            items={[
              { label: "文档 → markitdown" },
              { label: "网页 → trafilatura" },
              { label: "视频 → yt-dlp" },
            ]}
            activeIndex={0}
          />
        )}
      </div>

      <div className="band-foot x11-foot">
        <span>
          {step === 0
            ? "先别急着换模型"
            : step === 1
              ? "网页存的是整个页面，正文只是一块"
              : "都能一行装、一行跑"}
        </span>
        <span className="x11-src">来源：三个项目的官方文档</span>
      </div>
    </div>
  );
}
