import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">AI 自学笔记 · Prompt 入门</div>
        <h1 className="big">
          同样一句话问 AI
          <br />
          有时好 有时<span className="hl">答得歪</span>
        </h1>
        <p className="sub" style={{ marginTop: 30 }}>
          问题往往不出在模型，出在你那句 Prompt。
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
            <span className="gh-badge">两分钟讲清 <b>Prompt</b></span>
            <span className="gh-badge">聊聊 <b>3 个坑</b></span>
          </div>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
