import type { ChapterStepProps } from "../../registry/types";
import { Terminal } from "../../components/viz";

/** 03 · 怎么装（install） */
export default function Install(_: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">一行装完 · 先挑一个</span>
        <span className="g-spacer" />
        <span className="g-mono">install</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-term-box">
            <Terminal
              title="skills installer"
              lines={[
                "npx skills add <仓库全名>",
                "✓ 找到 177 个技能",
                "? 选择要装的技能",
                "✓ citation-management",
              ]}
            />
          </div>
          <div className="g-codepill">K-Dense-AI/scientific-agent-skills</div>
          <div className="g-chips">
            <span className="g-chip on">Claude Code</span>
            <span className="g-chip on">Cursor</span>
            <span className="g-chip">装完别全开</span>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          <strong>npx 是装包命令</strong> · 装完只留要用的那个，不占上下文
        </p>
      </div>
    </div>
  );
}
