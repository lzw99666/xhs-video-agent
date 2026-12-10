import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function WhatChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">结论先行</span>
          </div>
          <div className="gh-body">
            <div className="kicker">Prompt 到底是什么</div>
            <h1 className="hero">不是搜索词<br />是<span className="hl">任务说明书</span></h1>
            <p className="lead" style={{ marginTop: 24 }}>
              写清楚，AI 才<b>听得懂</b>。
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
            <span className="gh-repo">模糊 vs 清晰</span>
          </div>
          <div className="gh-body">
            <div className="kicker">同一句需求</div>
            <div className="gh-card" style={{ marginTop: 8 }}>
              <div className="gh-term" style={{ margin: 0 }}>
                <span className="c">「帮我写个总结」</span>
                <div style={{ color: "var(--text-mute)", marginTop: 8, fontSize: 19 }}>
                  模糊：AI 只能瞎猜你要啥
                </div>
              </div>
            </div>
            <div className="gh-card" style={{ marginTop: 16 }}>
              <div className="gh-term" style={{ margin: 0 }}>
                <span className="pr">「你是资深编辑，把 500 字文章总结成 3 条要点，每条不超 20 字」</span>
                <div style={{ color: "var(--text-mute)", marginTop: 8, fontSize: 19 }}>
                  清晰：结果一下就对齐
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 2 — 结论点
  return (
    <div className="gh-scene gh-center">
      <h1 className="big">三个要素<br /><span className="hl">写全才不跑偏</span></h1>
      <p className="sub" style={{ marginTop: 26 }}>
        你是谁 / 要它干啥 / 输出长啥样。
      </p>
    </div>
  );
}
