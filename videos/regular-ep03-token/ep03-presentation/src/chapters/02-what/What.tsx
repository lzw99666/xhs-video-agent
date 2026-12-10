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
            <div className="kicker">Token 到底是什么</div>
            <h1 className="hero">不是字母<br />也不是单词</h1>
            <p className="lead" style={{ marginTop: 24 }}>
              它是模型「切文本」的<b>最小单位</b>——模型眼里的「字数」。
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
            <span className="gh-repo">不同语言 · 切法不同</span>
          </div>
          <div className="gh-body">
            <div className="kicker">英文 vs 中文</div>
            <div className="gh-card" style={{ marginTop: 8 }}>
              <div className="gh-term" style={{ margin: 0 }}>
                <span className="c">Unbelievable</span> →{" "}
                <span className="pr">Un</span> + <span className="pr">believable</span>
                <div style={{ color: "var(--text-mute)", marginTop: 8, fontSize: 19 }}>
                  英文：按词片切，2~3 个 Token
                </div>
              </div>
            </div>
            <div className="gh-card" style={{ marginTop: 16 }}>
              <div className="gh-term" style={{ margin: 0 }}>
                你好 → <span className="pr">你</span> | <span className="pr">好</span>
                <div style={{ color: "var(--text-mute)", marginTop: 8, fontSize: 19 }}>
                  中文：基本按字，2 个 Token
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
      <h1 className="big">同样的意思<br /><span className="hl">中文更费 Token</span></h1>
      <p className="sub" style={{ marginTop: 26 }}>
        所以同一段话，用中文问，账单会比英文贵一点。
      </p>
    </div>
  );
}
