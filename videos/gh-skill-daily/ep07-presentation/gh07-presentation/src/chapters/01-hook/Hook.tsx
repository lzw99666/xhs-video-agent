import type { ChapterStepProps } from "../../registry/types";
import { DocStack } from "../../components/viz";
import repoShot from "../../assets/repo-crop.png";

/** 01 · 查无此文（hook） */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">SKILL 日报 · 第 7 期</span>
          <span className="g-spacer" />
          <span className="g-mono">scientific-agent-skills</span>
        </div>

        <div className="band-main">
          <div className="g-hook">
            <div className="g-hook-copy">
              <h1 className="g-hook-title">
                <span>AI 编的引用</span>
                <span className="g-accent">查无此文</span>
              </h1>
              <p className="g-hook-sub">你让 AI 补的参考文献，敢直接交吗？</p>
            </div>

            <div className="g-doc-wrap">
              <DocStack label="5 篇引用" />
              <span className="g-stamp s1">查无此文</span>
              <span className="g-stamp s2">DOI 不符</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            第一拍即封面 · <strong>AI 补的引用，点开才知道真假</strong> · 2026-12-02
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">18% 是编的 · 有个仓库专治</span>
        <span className="g-spacer" />
        <span className="g-mono">2023 · GPT-4</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-box g-shot-hero">
            <img
              src={repoShot}
              alt="github.com/K-Dense-AI/scientific-agent-skills 仓库页：59.3k star、5.2k fork、MIT，顶层目录 skills / tests / docs / scripts"
            />
          </div>

          <div className="g-stats">
            <div className="g-stat is-on">
              <span className="n">18%</span>
              <span className="l">GPT-4 引用是编的</span>
            </div>
            <div className="g-stat">
              <span className="n">59,266</span>
              <span className="l">star</span>
            </div>
            <div className="g-stat">
              <span className="n">177</span>
              <span className="l">科研技能</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          2023 · GPT-4 · 636 条引用 · Scientific Reports · 数据 2026-12-02
        </p>
      </div>
    </div>
  );
}
