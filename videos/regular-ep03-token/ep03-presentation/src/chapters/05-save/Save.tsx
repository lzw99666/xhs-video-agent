import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function SaveChapter({ step }: ChapterStepProps) {
  const tips = [
    "第一招：把 system prompt 里的废话和重复指令删干净。",
    "第二招：长文档别整篇丢进去，先摘要再喂，Token 直接砍一大半。",
    "第三招：同一个会话别无限累积历史，聊清楚一段就开新会话。",
  ];
  const shown = step + 1;
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo">真能省钱的 3 招</span>
        </div>
        <div className="gh-body">
          <div className="kicker">省 Token</div>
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
