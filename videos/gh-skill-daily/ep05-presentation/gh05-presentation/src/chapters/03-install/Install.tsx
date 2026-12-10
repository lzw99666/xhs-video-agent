import type { ChapterStepProps } from "../../registry/types";
import { CardGrid } from "../../components/viz";

/** 03 · 怎么装 */
export default function Install(_props: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">一行装完</span>
        <span className="g-spacer" />
        <span className="g-mono">npx skills</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-term">
            <div className="g-term-bar">
              <i />
              <i />
              <i />
              <span>bash</span>
            </div>
            <div className="g-term-body">
              <div className="g-term-line">
                <span className="p">$</span>
                <span>npx skills add</span>
              </div>
              <div className="g-term-line">
                <span className="p">&gt;</span>
                <span>coreyhaines31/marketingskills</span>
              </div>
              <div className="g-term-line is-hi">
                <span className="p">$</span>
                <span>-a claude-code</span>
              </div>
            </div>
          </div>
          <div style={{ position: "relative", width: "100%", height: 560 }}>
            <div className="viz-fill">
              <CardGrid items={["Claude Code", "Codex", "Cursor", "Windsurf"]} cols={2} activeIndex={0} />
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          <span className="g-mono">-a</span> 是指定宿主 —— 不加，可能只装进通用的{" "}
          <span className="g-mono">.agents/skills</span>，<strong>而 Claude Code 不读那里</strong>
        </p>
      </div>
    </div>
  );
}
