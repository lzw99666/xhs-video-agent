import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";
import before from "../../assets/before-dashboard.png";
import after from "../../assets/after-dashboard.png";

/** 01 · 一眼假 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">SKILL 日报 · 第 4 期</span>
          <span className="g-spacer" />
          <span className="g-mono">ui-ux-pro-max</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-compare">
              <figure className="g-cmp is-before">
                <img src={before} alt="同一后台页：只有基础 HTML、没有设计系统的版本" />
                <figcaption>直接写</figcaption>
              </figure>
              <figure className="g-cmp is-after">
                <img src={after} alt="同一后台页：用 ui-ux-pro-max 生成的设计系统重绘后的版本" />
                <figcaption>先查规则</figcaption>
              </figure>
            </div>
            <h1 className="g-title-xl">
              AI 前端一眼假，
              <br />
              差一张表
            </h1>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            同一后台页 · 同一份数据 · 仓库 README 对照案例 · <strong>2026-11-10 实截</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">表里装的东西</span>
        <span className="g-spacer" />
        <span className="g-mono">v2 · 仓库自述</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-starline">
            <span className="g-star-num">147,621</span>
            <span className="g-star-sub">★ · 今日 +1,422 · fork 15,619</span>
          </div>
          <div style={{ position: "relative", width: "100%", height: 780 }}>
            <div className="viz-fill">
              <ListStack
                items={[
                  { label: "行业规则", value: "192" },
                  { label: "UI 风格", value: "80" },
                  { label: "配色方案", value: "192" },
                  { label: "字体配对", value: "74" },
                ]}
                activeIndex={0}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">14.7 万星 · MIT · Python · 2026-11-10 实时抓取</p>
      </div>
    </div>
  );
}
