import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function CountChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">回头看三个坑</span>
          </div>
          <div className="gh-body">
            <div className="kicker">对照记</div>
            <h1 className="hero">三句话<span className="hl">记住</span></h1>
            <p className="lead" style={{ marginTop: 22 }}>
              指令模糊 → 给角色；贪心没格式 → 给格式；不迭代 → 给示例。
            </p>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 1 — 怎么练
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo">怎么练</span>
        </div>
        <div className="gh-body">
          <div className="kicker">最小公式</div>
          <div className="gh-term" style={{ marginTop: 6 }}>
            <span className="pr">你是谁</span> + <span className="pr">要啥</span> + <span className="pr">怎么输出</span>
          </div>
          <p className="lead" style={{ marginTop: 18 }}>
            写一条、看结果、改一条，手感是这么磨出来的。
          </p>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
