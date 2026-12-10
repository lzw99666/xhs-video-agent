import type { ChapterStepProps } from "../../registry/types";
import { Terminal } from "../../components/viz";

/** 03 · 怎么装 */
export default function Install({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">两行装完</span>
        <span className="g-spacer" />
        <span className="g-mono">npm · CLI</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 620 }}>
            <div className="viz-fill">
              <Terminal
                title="~/your-project"
                lines={[
                  "npm install -g ui-ux-pro-max-cli",
                  "uipro init --ai claude",
                ]}
              />
            </div>
          </div>
          <div className="g-chips">
            <span className={["g-chip", step >= 0 ? "on" : ""].join(" ")}>Claude Code</span>
            <span className="g-chip on">Cursor</span>
            <span className="g-chip on">Trae</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">装完你提 UI 需求，它自己先查表再写</p>
      </div>
    </div>
  );
}
