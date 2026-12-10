import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 08 · 数据与动作 */
export default function Verdict({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="badge-mono is-accent">SKILL 日报 · 第 4 期</span>
        <span className="g-spacer" />
        <span className="g-mono">ui-ux-pro-max</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 620 }}>
            <div className="viz-fill">
              <ListStack
                items={[
                  { label: "147,621 ★", value: "今日 +1,422" },
                  { label: "MIT", value: "Python" },
                  { label: "846 文件", value: "13 张表" },
                  { label: "2025-11-30 建仓", value: "今日仍在推" },
                ]}
                activeIndex={step === 0 ? 0 : 0}
              />
            </div>
          </div>
          <div className="g-cta">
            写 UI 之前，
            <br />
            先出设计系统
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">差的不是模型，是动手前有没有查表</p>
      </div>
    </div>
  );
}
