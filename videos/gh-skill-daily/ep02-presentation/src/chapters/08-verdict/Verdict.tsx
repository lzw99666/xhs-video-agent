import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function VerdictChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><b>mattpocock</b> / skills</span>
            <span className="gh-tab">还有一个</span>
          </div>
          <div className="gh-body">
            <div className="kicker">顺手安利</div>
            <h1 className="hero" style={{ fontSize: 52 }}>
              <MaskReveal show duration={600}><span className="hl">/improve-codebase-architecture</span></MaskReveal>
            </h1>
            <p className="sub" style={{ marginTop: 18 }}>隔几天扫一遍代码库，给你"加深模块"的候选。建议定期跑。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">它值不值</div>
        <h1 className="hero" style={{ maxWidth: "20ch" }}>
          <MaskReveal show duration={700}>
            <span>免费开源、<span className="hl">装完自更新</span>，<br />不会过期。</span>
          </MaskReveal>
        </h1>
        <div className="gh-badges" style={{ justifyContent: "center" }}>
          <span className="gh-badge">MIT</span>
          <span className="gh-badge">插件自更新</span>
          <span className="gh-badge">可改可组合</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">去哪找</div>
        <h1 className="hero" style={{ maxWidth: "20ch", fontSize: 54 }}>
          <MaskReveal show duration={700}>
            <span>仓库名 <span className="hl">mattpocock/skills</span>，<br />自己搜一下就有。</span>
          </MaskReveal>
        </h1>
        <p className="sub" style={{ marginTop: 20 }}>（不贴链接，平台不让导外站，你搜名字就行）</p>
      </div>
    );
  }

  // step 3 — sign off
  return (
    <div className="gh-scene gh-center">
      <div className="kicker">Skill 日报 · 第 2 期</div>
      <h1 className="big">
        <MaskReveal show duration={700}><span>我是 <span className="hl">Ziv</span>，明天继续。</span></MaskReveal>
      </h1>
    </div>
  );
}
