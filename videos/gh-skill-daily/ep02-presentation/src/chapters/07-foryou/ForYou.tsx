import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function ForYouChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">对你有什么用</div>
        <h1 className="hero" style={{ maxWidth: "20ch" }}>
          <MaskReveal show duration={700}>
            <span>你在自学 AI 写代码，<span className="hl">这套最对口</span>。</span>
          </MaskReveal>
        </h1>
      </div>
    );
  }

  if (step === 1) {
    const items = [
      ["/tdd", "先写测试，少返工"],
      ["/diagnosing-bugs", "出错帮你查清楚"],
      ["/grill-me", "动手前先对齐"],
    ];
    return (
      <div className="gh-scene">
        <div className="kicker">自学者最有用三个</div>
        <div className="gh-list" style={{ marginTop: 26 }}>
          {items.map(([c, d], i) => (
            <div className="gh-item" key={c}>
              <span className="mark">★</span>
              <span className="mono">{c}</span>
              <span style={{ color: "var(--text-2)", fontSize: 24 }}>— {d}</span>
              <MaskReveal show delay={i * 200} duration={500}><span /></MaskReveal>
            </div>
          ))}
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 2 — honest caveat
  return (
    <div className="gh-scene gh-center">
      <div className="kicker">一句大实话</div>
      <h1 className="hero" style={{ maxWidth: "20ch" }}>
        <MaskReveal show duration={700}>
          <span>先得会用工具，<br /><span className="hl">没装过先去装</span>。</span>
        </MaskReveal>
      </h1>
      <p className="sub" style={{ marginTop: 22 }}>要会跑命令行、装过 Cursor / Claude Code 类工具。纯新手，先去把工具配好再回来搬。</p>
    </div>
  );
}
