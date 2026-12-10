import type { ChapterStepProps } from "../../registry/types";
import { LoopArrow, Magnifier } from "../../components/viz";

/** 08 · 收口（verdict） */
export default function Verdict({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">回到开头：不是它坏</span>
          <span className="g-spacer" />
          <span className="g-mono">fix</span>
        </div>

        <div className="band-main">
          <div className="g-final">
            <div className="g-final-head">
              <h2 className="g-final-title">
                缺的是
                <br />
                <span className="g-accent">查库的流程</span>
              </h2>
              <div className="g-loop-box">
                <LoopArrow label="先查再写" sublabel="查库 → 补引用 → 核验" />
              </div>
            </div>

            <div className="g-codepill">npx skills add K-Dense-AI/scientific-agent-skills</div>

            <div className="g-actions">
              <div className="g-action">
                <span className="n">01</span>
                <span className="t">只装管引用那一个</span>
              </div>
              <div className="g-action">
                <span className="n">02</span>
                <span className="t">拿作业试一次</span>
              </div>
            </div>

            <div className="g-chips">
              <span className="g-chip">先查库</span>
              <span className="g-chip">再补引用</span>
              <span className="g-chip">逐条核</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            今晚只做一件事：<strong>装一个，试一次</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">SKILL 日报 · 第 7 期</span>
        <span className="g-spacer" />
        <span className="g-mono">2026-12-02</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-repo-card">
            <span className="g-repo-k">仓库全名</span>
            <span className="g-repo-name">K-Dense-AI / scientific-agent-skills</span>
            <span className="g-repo-old">旧名 claude-scientific-skills 也能跳过去</span>
          </div>

          <div className="g-last-row">
            <div className="g-last-mag">
              <Magnifier label="搜这个名字" />
            </div>
            <div className="g-switch-wrap">
              <span className="g-switch-k">只开 1 / 177</span>
              <div className="g-switches">
                {Array.from({ length: 30 }).map((_, i) => (
                  <span key={i} className={i === 4 ? "g-sw on" : "g-sw"} />
                ))}
              </div>
            </div>
          </div>

          <div className="g-close-note">
            <span className="g-close-num">1 / 177</span>
            <span className="g-close-t">只开这一个，不占上下文</span>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          别一次装 177 个 · 素材 <strong>2026-12-02 实截</strong> · 第七期完
        </p>
      </div>
    </div>
  );
}
