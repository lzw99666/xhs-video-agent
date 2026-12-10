import { TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Why.css";

export default function WhyChapter({ step }: ChapterStepProps) {
  return (
    <div className="wy scene stage-3band">
      <div className="band-top wy-top">
        <div className="kicker">为什么停在那个日期</div>
        <h2 className="wy-h2">
          训练结束那天，<span className="wy-em">就停住了</span>
        </h2>
      </div>

      <div className="band-main wy-main" data-step={step}>
        <div className="wy-rail-wrap">
          <TimelineRail ticks={["2025", "训练结束 5/18", "今天 12/09"]} activeIndex={1} />
          <div className="wy-dark">
            <div className="wy-dark-num">205</div>
            <div className="wy-dark-unit">天没有新输入</div>
          </div>
        </div>
        <div className="wy-param">
          <span className="wy-param-key">参数</span>
          <span className="wy-param-val">= 学完存下来的那堆数字，之后不再改</span>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">5/18 训练结束 → 12/09 今天 · 知识截止日期由训练数据决定</span>
      </div>
    </div>
  );
}
