import { TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 02 · what（2 拍）
 *   1 不按秒抽：相邻两帧 + 0→1 刻度（指针 0.30），讲清「差得够多才留」
 *   2 阈值会漏：10 秒刻度每格钉一张帧（地板 1.0）+ 静态课件对照
 */
export default function WhatChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cv-scene stage-3band">
        <div className="band-top cv-top">
          <div className="cv-kicker">难的不是拆 · 是哪一帧该留</div>
          <h2 className="cv-h2">
            不按秒抽 · 跟<em>上一帧</em>比
          </h2>
        </div>

        <div className="band-main">
          <div className="cv-pair">
            <div className="cv-frames">
              <div className="cv-frame left">
                <i>
                  <b className="cv-page-title">第 1 页 · 章节封面</b>
                  <div className="cv-page-lines">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="cv-page-chart">
                    <span style={{ height: "42%" }} />
                    <span style={{ height: "74%" }} />
                    <span style={{ height: "56%" }} />
                    <span style={{ height: "92%" }} />
                    <span style={{ height: "38%" }} />
                  </div>
                </i>
                <em className="cv-frame-label">上一帧</em>
              </div>
              <div className="cv-frame right">
                <i>
                  <b className="cv-page-title">第 2 页 · 下一页</b>
                  <div className="cv-page-block">
                    <span />
                    <span />
                    <span />
                  </div>
                </i>
                <em className="cv-frame-label">这一帧 · 画面换了</em>
              </div>
            </div>

            <div className="cv-scale">
              <div className="cv-scale-top">
                <span>0 · 完全一样</span>
                <span>1 · 完全不同</span>
              </div>
              <div className="cv-scale-rail">
                <i />
                <b />
              </div>
              <p className="cv-scale-note">差值够大才留 · 默认卡在 0.30</p>
            </div>
          </div>
        </div>

        <div className="band-foot cv-foot">
          <p>
            <span className="cv-dot" />
            相邻两帧算一个 0 到 1 的分数 · 越低越灵敏
          </p>
          <span className="cv-src">ffmpeg select 滤镜 gt(scene,T) · README 参数表 --scene 0.30 · 2026-12-06</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">只靠阈值会漏 · 所以还有地板</div>
        <h2 className="cv-h2">
          每秒<em>至少留一张</em>
        </h2>
      </div>

        <div className="band-main">
        <div className="cv-floor">
          <div className="cv-tl-head">
            <span>10 秒刻度 · 每格 1 秒</span>
            <span>地板 = 每秒至少留一张</span>
          </div>
          <div style={{ height: 300 }}>
            <TimelineRail
              ticks={["0s", "1s", "2s", "3s", "4s", "5s", "6s", "7s", "8s", "9s"]}
              activeIndex={9}
            />
          </div>

          <div className="cv-seconds">
            {Array.from({ length: 10 }).map((_, i) => (
              <div className="cv-sec" key={i}>
                <i />
                <span>{i}s</span>
              </div>
            ))}
          </div>

          <div className="cv-compare-line">
            <span>10 分钟静态课件</span>
            <i />
            <b>≈ 600 帧 → 去重后 1 帧</b>
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          课件整页硬切换，场景分数只有 0.019–0.028 · 比阈值低一个数量级
        </p>
        <span className="cv-src">README 对照表 + video-to-skill frame-selection 实测 · 2026-12-06</span>
      </div>
    </div>
  );
}
