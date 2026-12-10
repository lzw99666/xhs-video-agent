import type { ChapterStepProps } from "../../registry/types";
import repoShot from "../../assets/repo-hero.png";
import "./hook.css";

/** 01 · 一眼假（hook） */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">SKILL 日报 · 第 8 期</span>
          <span className="g-spacer" />
          <span className="g-mono">frontend-slides</span>
        </div>

        <div className="band-main">
          <div className="hk-stage">
            <div className="hk-stack">
              <div className="g-slide g-ai-page hk-card hk-c1">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                  <div className="g-slide-cols">
                    <span /> <span /> <span />
                  </div>
                </div>
              </div>
              <div className="g-slide g-ai-page hk-card hk-c2">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                  <div className="g-slide-cols">
                    <span /> <span /> <span />
                  </div>
                </div>
              </div>
              <div className="g-slide g-ai-page hk-card hk-c3">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                  <div className="g-slide-cols">
                    <span /> <span /> <span />
                  </div>
                </div>
              </div>
              <span className="g-stamp hk-stamp">AI 味</span>
            </div>

            <h1 className="g-title-xl hk-title">
              <span>AI 做的 PPT</span>
              <span className="g-red">一眼假</span>
            </h1>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            你交给老板的那份 · <strong>白底 / 紫渐变 / 圆角卡片</strong> · 第 8 期
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">三万三千星 · 它先给你看三张</span>
        <span className="g-spacer" />
        <span className="g-mono">MIT · JavaScript</span>
      </div>

      <div className="band-main">
        <div className="hk-vert">
          <div className="g-window hk-window">
            <div className="g-winbar">
              <i />
              <i />
              <i />
              <span>github.com/zarazhangrui/frontend-slides</span>
            </div>
            <img
              className="g-shot hk-repo"
              src={repoShot}
              alt="github.com/zarazhangrui/frontend-slides 仓库页：33.7k star、2.6k fork、MIT，顶层 4 个目录 + 8 个文件"
            />
          </div>

          <div className="hk-bottom">
            <div className="g-stat is-on hk-stat">
              <span className="n">33.7k</span>
              <span className="l">star · 2.6k fork</span>
            </div>

            <div className="hk-mini">
              <div className="hk-mini-card">
                <div className="hk-mini-line w70" />
                <div className="hk-mini-line w50" />
                <div className="hk-mini-line w60" />
                <span>保守</span>
              </div>
              <div className="hk-mini-card is-on">
                <div className="hk-mini-line w60" />
                <div className="hk-mini-line w80" />
                <div className="hk-mini-line w45" />
                <span>大胆</span>
              </div>
              <div className="hk-mini-card">
                <div className="hk-mini-line w50" />
                <div className="hk-mini-line w65" />
                <div className="hk-mini-line w75" />
                <span>野路子</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          2026-12-04 实截 · 32,162 star（12-03 抓取）→ 页面读数 33.7k · MIT
        </p>
      </div>
    </div>
  );
}
