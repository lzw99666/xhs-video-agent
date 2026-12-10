import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 07 · 谁该装（for-you） */
export default function ForYou({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">先看你手上有没有要交的论文</span>
        <span className="g-spacer" />
        <span className="g-mono">fit</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-chips">
            <span className="g-chip on">该装 3 类</span>
            <span className="g-chip">别装 2 类</span>
            <span className="g-chip">2.72.0 已拆出 docx / pdf</span>
          </div>
          <div className="g-list-box">
            <ListStack
              activeIndex={step}
              items={[
                { label: "要查文献的", value: "✓" },
                { label: "要跑统计的", value: "✓" },
                { label: "要写论文的", value: "✓" },
                { label: "只做排版的", value: "×" },
                { label: "不做科研、只写周报的", value: "×" },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          判据只有一条：<strong>你手上有没有一篇要交的论文</strong>
        </p>
      </div>
    </div>
  );
}
