import type { ChapterStepProps } from "../../registry/types";
import { PipelineFlow } from "../../components/viz";

/** 03 · 怎么装（左：三步流程；右：三条命令与执行结果） */
export default function Install(_props: ChapterStepProps) {
  const rows = [
    { cmd: "/plugin marketplace add AgriciDaniel/claude-seo", res: "marketplace added" },
    { cmd: "/plugin install claude-seo@agricidaniel-claude-seo", res: "29 skills, 20 agents" },
    { cmd: "/seo setup", res: "python + chromium ready" },
  ];
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">三条命令 · 装完先别急着跑</span>
        <span className="g-spacer" />
        <span className="g-mono">claude code</span>
      </div>
      <div className="band-main">
        <div className="g-split" style={{ alignItems: "center" }}>
          <div style={{ position: "relative", width: "100%", aspectRatio: "0.8" }}>
            <div className="viz-fill">
              <PipelineFlow steps={["加市场", "装插件", "建环境"]} activeIndex={2} />
            </div>
          </div>
          <div className="g-stack" style={{ gap: 20 }}>
            {rows.map((r, i) => (
              <div key={r.cmd} className="g-panel" style={{ padding: "22px 24px", minHeight: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span className="g-mono" style={{ color: "var(--accent)", fontSize: 22 }}>
                    {i + 1}
                  </span>
                  <span
                    className="g-mono"
                    style={{
                      fontSize: 21,
                      color: "var(--text)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {r.cmd}
                  </span>
                </div>
                <span className="g-mono" style={{ fontSize: 21, color: "var(--pos)", marginLeft: 34 }}>
                  ✓ {r.res}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          setup 只在自己的目录里装 Python 与无头浏览器 —— 装坏了 <strong>/seo doctor</strong> 能查
        </p>
      </div>
    </div>
  );
}
