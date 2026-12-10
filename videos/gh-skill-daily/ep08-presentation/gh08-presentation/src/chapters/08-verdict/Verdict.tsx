import type { ChapterStepProps } from "../../registry/types";
import { LoopArrow, TimelineRail } from "../../components/viz";
import ogShot from "../../assets/og-cover.png";
import "./verdict.css";

/** 08 · 结论（verdict） */
export default function Verdict({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">回到开头</span>
          <span className="g-spacer" />
          <span className="g-mono">平均值不是能力问题</span>
        </div>

        <div className="band-main">
          <div className="vd-loop">
            <div className="vd-loop-viz">
              <LoopArrow label="先给三个具体的" sublabel="让你指，不是让你描述" />
            </div>

            <div className="vd-steps">
              <div className="vd-step">
                <span className="i">1</span>
                <span className="t">你要什么</span>
              </div>
              <div className="vd-step">
                <span className="i">2</span>
                <span className="t">说不清</span>
              </div>
              <div className="vd-step">
                <span className="i">3</span>
                <span className="t">它给平均值</span>
              </div>
              <div className="vd-step is-on">
                <span className="i">4</span>
                <span className="t">一眼假</span>
              </div>
            </div>
          </div>

          <h2 className="g-title-lg vd-line">
            它治的不是 AI 不会设计，
            <br />
            是<span className="g-accent">不知道你要什么</span>。
          </h2>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            先给三个具体的让你指 · <strong>比问「你想要什么风格」有用</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">SKILL 日报 · 第 8 期</span>
        <span className="g-spacer" />
        <span className="g-mono">zarazhangrui/frontend-slides</span>
      </div>

      <div className="band-main">
        <div className="vd-end">
          <div className="vd-rail">
            <TimelineRail
              ticks={["搜仓库名", "只要三张样片", "挑一张再开工"]}
              activeIndex={2}
            />
          </div>

          <div className="vd-og">
            <img className="vd-og-img" src={ogShot} alt="frontend-slides 仓库官方 OG 封面" />
            <span className="vd-og-cap">官方 OG · 2026-12-04 采集</span>
          </div>

          <h2 className="g-title-lg vd-close">
            下次先只要三张样片，
            <br />
            <span className="g-accent">挑一张再让它开工</span>。
          </h2>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          回收：开头那份一眼假 · <strong>病根是跳过了「挑样片」</strong>
        </p>
      </div>
    </div>
  );
}
