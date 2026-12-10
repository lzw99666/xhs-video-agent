import {
  ListStack,
  LoopArrow,
  Magnifier,
  PipelineFlow,
} from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/** 05 · 结尾：按类型选，转完挑着喂（4 步） */
export default function Ending({ step }: ChapterStepProps) {
  return (
    <div className="x11-scene stage-3band">
      <div className="band-top x11-top">
        <div className="x11-kick">怎么用 · 05</div>
        <h2 className="x11-h">
          {step === 0 ? (
            <>三个都<em>免费</em></>
          ) : step === 1 ? (
            <>转完别整份塞</>
          ) : step === 2 ? (
            <>按类型选一个</>
          ) : (
            <>回到开头那堆资料</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <ListStack
            items={[
              { label: "markitdown" },
              { label: "trafilatura" },
              { label: "yt-dlp" },
            ]}
            activeIndex={0}
          />
        ) : step === 1 ? (
          <Magnifier label="先挑相关的那几段" />
        ) : step === 2 ? (
          <PipelineFlow steps={["文档", "网页", "视频"]} activeIndex={2} />
        ) : (
          <LoopArrow label="格式不是障碍" sublabel="先转文字，再喂给它" />
        )}
      </div>

      <div className="band-foot x11-foot">
        <span>
          {step === 0
            ? "GitHub、PyPI 搜名字就能装"
            : step === 1
              ? "工具解决格式，解决不了长度"
              : step === 2
                ? "三个不用都装"
                : "装、跑、挑：三步"}
        </span>
        <span className="x11-src">
          {step === 0 ? "MIT / Apache-2.0 / Unlicense" : "本片建议"}
        </span>
      </div>
    </div>
  );
}
