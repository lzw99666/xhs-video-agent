import type { ChapterStepProps } from "../../registry/types";
import { TimelineRail } from "../../components/viz";
import arch from "../../assets/archify-dark.png";

/** 05 · 技能①：读仓库，带出处 */
export default function Skill1({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">SRC</span>
          <span className="g-kicker">每个节点挂一个出处</span>
          <span className="g-spacer" />
          <span className="g-mono">pinned commit</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-stage-shot" style={{ height: 560 }}>
              <img src={arch} alt="archify 从仓库生成的架构图，节点带出处角标" />
              <span className="g-src" style={{ left: "12%", top: "22%" }}>
                SRC 1
              </span>
              <span className="g-src" style={{ left: "45%", top: "46%" }}>
                SRC 2
              </span>
              <span className="g-src dim" style={{ left: "74%", top: "70%" }}>
                SRC 3
              </span>
            </div>
            <div className="g-codepill">archify/bin/archify.mjs:118</div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            点开跳到<strong>源文件那几行</strong> · 钉死在某个版本上
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">画完就过期</span>
        <span className="g-spacer" />
        <span className="g-mono">3 个月后</span>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <TimelineRail ticks={["画图日", "改 30 次", "图错了", "可核对"]} activeIndex={2} />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">有出处，代码改了你能回去核对</p>
      </div>
    </div>
  );
}
