import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function SaveChapter({ step }: ChapterStepProps) {
  const tips = [
    "坑三：拿到不满意就换模型、骂它笨，从来不想着改 Prompt。",
    "但你没给它示例——复杂任务不带 few-shot，同一类指令会反复翻车。",
    "破法：给一两个示例，再一轮一轮改。Prompt 是调出来的，改它比换模型管用。",
  ];
  const shown = step + 1;
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo">坑三 · 不迭代</span>
        </div>
        <div className="gh-body">
          <div className="kicker">最可惜的一种</div>
          <div className="gh-list">
            {tips.slice(0, shown).map((t, i) => (
              <div className="gh-item" key={i}>
                <span className="mark">✓</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
