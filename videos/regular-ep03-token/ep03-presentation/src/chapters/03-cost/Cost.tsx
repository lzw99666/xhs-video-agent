import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function CostChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">它怎么扣你钱</span>
          </div>
          <div className="gh-body">
            <div className="kicker">计费单位</div>
            <h1 className="hero">按 <span className="hl">Token</span> 算钱</h1>
            <p className="lead" style={{ marginTop: 22 }}>
              不是按你敲的字数，是模型数过的「Token」。
            </p>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">报价长这样</span>
          </div>
          <div className="gh-body">
            <div className="gh-card">
              <div className="gh-stat">
                <div className="num accent">¥ / 1K</div>
                <div className="lab">每 1K Token 多少钱</div>
              </div>
            </div>
            <p className="lead" style={{ marginTop: 24 }}>
              你每发一句、AI 每回一句，都在累计消耗。
            </p>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 2 — 长对话越聊越贵
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo">长对话 · 越聊越贵</span>
        </div>
        <div className="gh-body">
          <p className="lead" style={{ marginTop: 0 }}>
            上下文越长越贵——前面的历史，模型每次都要重读一遍，<b>全算 Token</b>。
          </p>
          <div className="gh-card" style={{ marginTop: 20 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["你问", "AI答", "你问", "AI答", "你问", "…"].map((t, i) => (
                <span key={i} className="gh-badge">
                  {t} <b>+{i + 1}</b>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
