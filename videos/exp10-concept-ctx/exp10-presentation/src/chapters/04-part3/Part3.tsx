import { BrowserWindow, DocStack, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/** 04 · 主体三：越长，越不稳（4 步） */
export default function Part3({ step }: ChapterStepProps) {
  return (
    <div className="x10-scene stage-3band">
      <div className="band-top x10-top">
        <div className="x10-kick">长度 · 04</div>
        <h2 className="x10-h">
          {step === 0 ? (
            <>2025 年又补了一刀</>
          ) : step === 1 ? (
            <>难度不变，只加<em>长度</em></>
          ) : step === 2 ? (
            <>更反直觉的是</>
          ) : (
            <>真实对话里也一样</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <BrowserWindow url="research.trychroma.com/context-rot" highlight={0} />
        ) : step === 1 ? (
          <ListStack
            items={[
              { label: "不加干扰", value: "基线" },
              { label: "加 1 个", value: "明显下降" },
              { label: "加 4 个", value: "掉得更多" },
            ]}
            activeIndex={2}
          />
        ) : step === 2 ? (
          <DocStack label="越整齐，反而越差" />
        ) : (
          <ListStack
            items={[
              { label: "全量输入 113k", value: "更差" },
              { label: "聚焦输入 300", value: "更准" },
            ]}
            activeIndex={1}
          />
        )}
      </div>

      <div className="band-foot x10-foot">
        <span>
          {step === 0
            ? "18 个模型 · 4 家厂商"
            : step === 1
              ? "只动无关内容的量"
              : step === 2
                ? "打乱顺序，成绩反而升"
                : "同一任务，两种喂法"}
        </span>
        <span className="x10-src">
          {step === 0 ? "Chroma · Context Rot（2025-07）" : "来源：Chroma Context Rot"}
        </span>
      </div>
    </div>
  );
}
