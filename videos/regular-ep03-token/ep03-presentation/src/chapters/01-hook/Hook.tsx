import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">AI 自学笔记 · Token 入门</div>
        <h1 className="big">
          你每次调 AI
          <br />
          都在烧一种叫 <span className="hl">Token</span> 的东西
        </h1>
        <p className="sub" style={{ marginTop: 30 }}>
          但你大概率没见过它长啥样，也不知道它怎么扣你钱。
        </p>
      </div>
    );
  }

  // step 1 — 亮相
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo"><b>Ziv学AI</b> · 真诚学习者</span>
        </div>
        <div className="gh-body">
          <div className="kicker">我是</div>
          <h1 className="hero">Ziv</h1>
          <p className="lead" style={{ marginTop: 26 }}>
            中国地质大学 · 非科班，正在自学 AI。
          </p>
          <div className="gh-badges" style={{ marginTop: 30 }}>
            <span className="gh-badge">两分钟讲清 <b>Token</b></span>
            <span className="gh-badge">再教你 <b>3 招省钱</b></span>
          </div>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
