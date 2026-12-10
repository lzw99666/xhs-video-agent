import type { ChapterStepProps } from "../../registry/types";
import skillShot from "../../assets/skill-principles.png";
import "./skill1.css";

const BANS = ["紫渐变 + 白底", "Inter / Arial 这类默认字体", "圆角卡片 + 彩色左边框"];

const FAKE_TAGS = ["preview", "Option A", "template"];

/** 05 · 技能① · 它怎么防 AI 味（skill1） */
export default function Skill1({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">禁做清单 · 仓库自己写的</span>
          <span className="g-spacer" />
          <span className="g-mono">Avoid generic AI aesthetics</span>
        </div>

        <div className="band-main">
          <div className="s1-vert">
            <div className="g-ban-list">
              {BANS.map((b, i) => (
                <div key={b} className={`g-ban${i === 2 ? " is-active" : ""}`}>
                  <span className="x">✕</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <div className="g-window s1-win">
              <div className="g-winbar">
                <i />
                <i />
                <i />
                <span>SKILL.md · 原则 3 Distinctive Design</span>
              </div>
              <img
                className="g-shot s1-principles"
                src={skillShot}
                alt="SKILL.md 核心原则第 3 条 Distinctive Design：No generic AI slop，每一页都必须像手工做的"
              />
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            紫渐变 / 默认字体 / 圆角彩边 · <strong>全是 AI 的老毛病</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">它连自己都防</span>
        <span className="g-spacer" />
        <span className="g-mono">preview authenticity rules</span>
      </div>

      <div className="band-main">
        <div className="s1-anti">
          <div className="g-quote s1-quote">
            原文承认：模型会反复收敛到 <em>Space Grotesk</em>，
            <br />
            要求故意避开。
          </div>

          <div className="g-slides s1-slides">
            {["保守", "大胆", "野路子"].map((label, i) => (
              <div key={label} className="g-slide s1-slide">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                </div>
                <span className="s1-fake">{FAKE_TAGS[i]}</span>
                <div className="g-slide-tag">{label}</div>
              </div>
            ))}
          </div>

          <p className="g-foot-note s1-note">
            样片上不许出现 <strong>preview / Option A / 模板名</strong> · 只能像真的一页
          </p>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          NON-NEGOTIABLE · <strong>假的过程标签一律划掉</strong>
        </p>
      </div>
    </div>
  );
}
