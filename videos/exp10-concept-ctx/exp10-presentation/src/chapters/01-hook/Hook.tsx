import { ListStack, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/** 01 · 钩子：换个位置问，答案就变了（3 步） */
export default function Hook({ step }: ChapterStepProps) {
  return (
    <div className="x10-scene stage-3band">
      <div className="band-top x10-top">
        <div className="x10-kick">上下文窗口 · 01</div>
        <h2 className="x10-h">
          {step === 0 ? (
            <>同一份报告，问两个地方</>
          ) : step === 1 ? (
            <>同一份文件，同一个模型</>
          ) : (
            <>不是它偷懒</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <ListStack
            items={[
              { label: "问第 3 页", value: "答得准" },
              { label: "问第 180 页", value: "开始编" },
            ]}
            activeIndex={1}
          />
        ) : step === 1 ? (
          <ListStack
            items={[
              { label: "同一份文件" },
              { label: "同一个模型" },
              { label: "只是问的位置不同", value: "变了" },
            ]}
            activeIndex={2}
          />
        ) : (
          <LoopArrow label="一次能装下的" sublabel="本来就有上限" />
        )}
      </div>

      <div className="band-foot x10-foot">
        <span>
          {step === 0
            ? "三百页的报告，只换了问的位置"
            : step === 1
              ? "变的只有一个变量"
              : "这是容量问题，不是态度问题"}
        </span>
        <span className="x10-src">来源：OpenAI Docs / arXiv:2307.03172</span>
      </div>
    </div>
  );
}
