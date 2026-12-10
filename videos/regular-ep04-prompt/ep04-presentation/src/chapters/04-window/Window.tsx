import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function WindowChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">坑二</div>
        <h1 className="big">太贪心<span className="hl">没格式</span></h1>
        <p className="sub" style={{ marginTop: 26 }}>
          一次塞五个要求，还不说要什么格式。
        </p>
      </div>
    );
  }

  if (step === 1) {
    const parts: [string, number][] = [
      ["要求一", 25],
      ["要求二", 25],
      ["要求三", 25],
      ["要求四", 25],
    ];
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">为什么乱</span>
          </div>
          <div className="gh-body">
            <p className="lead" style={{ marginTop: 0 }}>
              结果就是东一榔头西一棒，一大段黏在一起，还得自己再整理。
            </p>
            <div className="gh-list">
              {parts.map(([n, w]) => (
                <div className="gh-item" key={n}>
                  <span className="mark">▮</span>
                  <span style={{ flex: 1 }}>{n}</span>
                  <span className="mono">{w}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 2 — 破法
  return (
    <div className="gh-scene gh-center">
      <h1 className="big">把活儿<span className="hl">说细</span></h1>
      <p className="sub" style={{ marginTop: 26 }}>
        要列表就写 markdown，要结构化就写 JSON，它才交得整齐。
      </p>
    </div>
  );
}
