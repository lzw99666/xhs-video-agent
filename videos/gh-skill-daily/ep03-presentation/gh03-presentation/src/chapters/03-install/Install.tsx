import type { ChapterStepProps } from "../../registry/types";
import { Terminal } from "../../components/viz";

/** 03 · 怎么装 */
export default function Install({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">装它不用改你的项目</span>
        <span className="g-spacer" />
        <span className="g-mono">agent skill</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 640 }}>
            <div className="viz-fill">
              <Terminal
                title="~/your-project"
                lines={[
                  "# 跟 AI 说一句：",
                  "读 archify 的安装指南，帮我装好",
                  "✓ archify 3.2.0 ready",
                  "# 冒烟测试：浏览器—接口—缓存—数据库",
                ]}
              />
            </div>
          </div>
          <div className="g-chips">
            <span className={["g-chip", step >= 0 ? "on" : ""].join(" ")}>Claude Code</span>
            <span className="g-chip on">Codex</span>
            <span className="g-chip on">Cursor</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">三十秒内出一张能点的图 = 通了</p>
      </div>
    </div>
  );
}
