import type { ChapterStepProps } from "../../registry/types";
import repoPage from "../../assets/repo-page.png";
import demoRoute from "../../assets/archify-demo-route.png";

/** 02 · 它是什么 */
export default function What({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">94,218 ★</span>
          <span className="g-kicker">今日 +12,362</span>
          <span className="g-spacer" />
          <span className="g-mono">Apache-2.0</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-window">
              <div className="g-winbar">
                <i />
                <i />
                <i />
                <span>github.com/tt-a1i/archify</span>
              </div>
              <img
                className="g-shot"
                src={repoPage}
                style={{ height: 500 }}
                alt="archify 仓库页真实截图"
              />
            </div>
            <div className="g-data">
              <div className="g-data-row">
                <span className="k">Stars</span>
                <span className="v hi">94,218</span>
              </div>
              <div className="g-data-row">
                <span className="k">今日新增</span>
                <span className="v">+12,362</span>
              </div>
              <div className="g-data-row">
                <span className="k">License</span>
                <span className="v">Apache-2.0</span>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">tt-a1i/archify · 2026-11-07 实测</p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">不是一张示意图</span>
        <span className="g-spacer" />
        <span className="g-mono">HTML · 可交互</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-stage-shot" style={{ height: 620 }}>
            <img src={demoRoute} alt="archify 生成的缓存未命中时序图，带路径面板" />
          </div>
          <div className="g-chips">
            <span className="g-chip on">点方块看上下游</span>
            <span className="g-chip on">走完整条路</span>
            <span className="g-chip on">导图片 / PDF</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          Path 面板：<strong>Web App → API → Postgres</strong> · 3 节点 2 步
        </p>
      </div>
    </div>
  );
}
