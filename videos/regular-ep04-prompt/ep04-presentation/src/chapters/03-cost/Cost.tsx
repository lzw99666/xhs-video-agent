import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function CostChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">坑一 · 当搜索引擎</span>
          </div>
          <div className="gh-body">
            <div className="kicker">最典型的一种</div>
            <h1 className="hero">一句话<span className="hl">甩过去</span></h1>
            <p className="lead" style={{ marginTop: 22 }}>
              「帮我写个周报」「讲讲区块链」——模糊指令，AI 只能赌你的意图。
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
            <span className="gh-repo">为什么答得歪</span>
          </div>
          <div className="gh-body">
            <div className="gh-card">
              <div className="gh-stat">
                <div className="num accent">猜意图</div>
                <div className="lab">AI 不是你肚子里的蛔虫</div>
              </div>
            </div>
            <p className="lead" style={{ marginTop: 24 }}>
              没给背景、没给目标，它只能按最常见的理解答，答非所问太正常了。
            </p>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 2 — 破法
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo">坑一 · 破法</span>
        </div>
        <div className="gh-body">
          <p className="lead" style={{ marginTop: 0 }}>
            先写「你是谁 + 要啥 + 有啥约束」——角色、任务、格式这三样给齐，对齐率立刻上来。
          </p>
          <div className="gh-card" style={{ marginTop: 20 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["角色", "+ 任务", "+ 格式"].map((t, i) => (
                <span key={i} className="gh-badge">
                  {t}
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
