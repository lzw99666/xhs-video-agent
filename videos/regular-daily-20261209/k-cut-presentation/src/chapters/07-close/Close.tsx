import { TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Close.css";

export default function CloseChapter({ step }: ChapterStepProps) {
  return (
    <div className="cl scene stage-3band">
      <div className="band-top cl-top">
        <div className="kicker">回收</div>
        <h2 className="cl-h2">
          它不是笨，是<span className="cl-em">日历停在六月</span>
        </h2>
      </div>

      <div className="band-main cl-main" data-step={step}>
        <div className="cl-rail-wrap">
          <TimelineRail ticks={["2025", "训练结束 5/18", "今天 12/09"]} activeIndex={2} />
          <div className="cl-dark" />
          <div className="cl-arrow">你递过去的材料</div>
        </div>
        <div className="cl-card">你要十二月的答案，得自己把十二月的材料递过去</div>
      </div>

      <div className="band-foot">
        <span className="label-mono">知识截止日期不会自己往前走 · 除非你把新材料递进去</span>
      </div>
    </div>
  );
}
