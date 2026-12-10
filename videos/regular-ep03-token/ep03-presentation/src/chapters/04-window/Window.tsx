import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function WindowChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">第二个概念</div>
        <h1 className="big">上下文窗口<br /><span className="hl">Context Window</span></h1>
        <p className="sub" style={{ marginTop: 26 }}>
          模型一次能「看见」的 Token 上限。
        </p>
      </div>
    );
  }

  if (step === 1) {
    const parts: [string, number][] = [
      ["system 设定", 18],
      ["聊天历史", 40],
      ["本次输入", 22],
      ["待生成回答", 20],
    ];
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">窗口里装了啥</span>
          </div>
          <div className="gh-body">
            <p className="lead" style={{ marginTop: 0 }}>
              这些全要塞进同一个窗口：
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

  // step 2 — 失忆
  return (
    <div className="gh-scene gh-center">
      <h1 className="big">塞太满会<span className="hl">失忆</span></h1>
      <p className="sub" style={{ marginTop: 26 }}>
        最早的对话被截断，前面说过的事，AI 转头就忘。
      </p>
    </div>
  );
}
