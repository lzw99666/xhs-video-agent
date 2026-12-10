import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function TddChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">重点技能 ①</div>
        <h1 className="big">
          <MaskReveal show duration={700}><span className="hl">/tdd</span></MaskReveal>
        </h1>
        <p className="sub" style={{ marginTop: 22 }}>先写测试，再写代码。red-green-refactor。</p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="gh-scene">
        <div className="kicker">第 1 步 · 红</div>
        <div className="gh-card" style={{ borderColor: "var(--gh-red)", background: "rgba(248,81,73,0.10)" }}>
          <div className="gh-term" style={{ border: "none", background: "transparent", padding: 0, fontSize: 26 }}>
            <span className="pr">$ </span><span className="cmd">npm test</span><br />
            <span style={{ color: "var(--gh-red)" }}>✗ FAIL · 0 passing, 1 failing</span>
          </div>
          <p className="sub" style={{ marginTop: 14, fontSize: 24 }}>先写失败测试，看着它红。</p>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="gh-scene">
        <div className="kicker">第 2 步 · 绿</div>
        <div className="gh-card" style={{ borderColor: "var(--gh-green)", background: "rgba(63,185,80,0.10)" }}>
          <div className="gh-term" style={{ border: "none", background: "transparent", padding: 0, fontSize: 26 }}>
            <span className="pr">$ </span><span className="cmd">npm test</span><br />
            <span style={{ color: "var(--gh-green)" }}>✓ PASS · 1 passing</span>
          </div>
          <p className="sub" style={{ marginTop: 14, fontSize: 24 }}>再写最少代码，看它过。返工少一大半。</p>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 3 — hero
  return (
    <div className="gh-scene gh-center">
      <h1 className="hero" style={{ maxWidth: "20ch" }}>
        <MaskReveal show duration={700}>
          <span>翻车多半是<span className="hl">没测试</span>，<br />tdd 正好治这个。</span>
        </MaskReveal>
      </h1>
    </div>
  );
}
