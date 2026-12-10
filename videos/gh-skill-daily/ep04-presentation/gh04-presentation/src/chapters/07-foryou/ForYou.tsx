import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 07 · 谁该装 */
export default function ForYou({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">谁该装</span>
        <span className="g-spacer" />
        <span className="g-mono">装 or 别装</span>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <ListStack
            items={[
              { label: "装 · 用 AI 写前端", value: "你缺判断" },
              { label: "装 · 自己不是设计师", value: "拿规则补" },
              { label: "别装 · 已有设计规范", value: "重复一套" },
              { label: "别装 · 只想要效果图", value: "它不做图" },
            ]}
            activeIndex={step}
          />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-rule-red">它给规则，不做图；你已有的规范，它不会替你守。</p>
      </div>
    </div>
  );
}
