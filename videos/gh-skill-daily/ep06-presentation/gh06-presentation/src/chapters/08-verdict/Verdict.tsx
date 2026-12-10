import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 08 · 收口 */
export default function Verdict({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">回到开头：不是内容差</span>
          <span className="g-spacer" />
          <span className="g-mono">tonight</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <h2 className="g-title-lg">
              搜不到，是<span className="g-accent">标签缺了</span>
            </h2>
            <div className="g-codepill" style={{ fontSize: 34 }}>
              $ /seo audit 你的域名
            </div>
            <div style={{ position: "relative", width: "80%", margin: "0 auto", aspectRatio: "0.94" }}>
              <div className="viz-fill">
                <ListStack
                  items={[
                    { label: "先跑一次，让它列缺的", value: "10–15 min" },
                    { label: "缺什么补什么，别猜", value: "按单修" },
                  ]}
                  activeIndex={1}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            先诊断再动手 —— <strong>不看报告就补标签，等于闭着眼改</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">SKILL 日报 · 第 6 期</span>
        <span className="g-spacer" />
        <span className="g-mono">done</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <p className="g-cta">
            三样最常缺的
            <br />
            补完就能被读懂
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, width: "100%" }}>
            {["结构化数据", "站点地图", "canonical"].map((t, i) => (
              <div
                key={t}
                className="g-panel"
                style={{
                  borderColor: i === 2 ? "var(--accent)" : "var(--rule)",
                  background: i === 2 ? "var(--accent-soft)" : "var(--surface-2)",
                  minHeight: 260,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <span className="g-mono" style={{ color: i === 2 ? "var(--accent)" : "var(--text-mute)" }}>
                  0{i + 1}
                </span>
                <span className="g-title-md" style={{ fontSize: 38 }}>
                  {t}
                </span>
              </div>
            ))}
          </div>
          <div className="g-chips">
            <span className="g-chip on">canonical = 这页的正式地址</span>
            <span className="g-chip">只留一个</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">仓库：AgriciDaniel / claude-seo · MIT · 素材 2026-12-01 实截</p>
      </div>
    </div>
  );
}
