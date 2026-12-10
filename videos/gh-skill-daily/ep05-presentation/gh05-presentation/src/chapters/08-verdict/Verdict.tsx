import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 08 · 收口 */
export default function Verdict(_props: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="badge-mono is-accent">SKILL 日报 · 第 5 期</span>
        <span className="g-spacer" />
        <span className="g-mono">2026-11-13</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 520 }}>
            <div className="viz-fill">
              <ListStack
                items={[
                  { label: "star", value: "60,073" },
                  { label: "技能", value: "53" },
                  { label: "考卷", value: "159 题" },
                ]}
                activeIndex={2}
              />
            </div>
          </div>
          <p className="g-cta">
            写一句「当用户想要……」，
            <br />
            再补一道擦边反例
          </p>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          <strong>它没翻技能，不是不会</strong> —— 是没人告诉它什么时候该翻
        </p>
      </div>
    </div>
  );
}
