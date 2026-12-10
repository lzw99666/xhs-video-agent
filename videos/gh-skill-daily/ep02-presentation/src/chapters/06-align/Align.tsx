import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

const DATA = [
  { cmd: "/grill-me", zh: "动手前先对齐", desc: "让 agent 详细追问你的需求，少跑偏。作者说这是他最火的技能。", tag: "productivity" },
  { cmd: "/grill-with-docs", zh: "帮 AI 说同一种话", desc: "建立共享语言，把难讲清的决定写进 ADR。", tag: "engineering" },
  { cmd: "/diagnosing-bugs", zh: "出错帮你查哪段", desc: "把调试包成逐阶段把关的纪律循环。", tag: "engineering" },
  { cmd: "/to-spec", zh: "动手前先考你", desc: "先问你碰哪些模块，再生成 spec。", tag: "engineering" },
];

export default function AlignChapter({ step }: ChapterStepProps) {
  const d = DATA[step]!;
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo"><b>mattpocock</b> / skills</span>
          <span className="gh-tab">重点技能 ②</span>
        </div>
        <div className="gh-body">
          <div className="kicker">第 {step + 1} 个</div>
          <h1 className="hero" style={{ fontSize: 58 }}>
            <MaskReveal show duration={600}><span className="hl">{d.cmd}</span></MaskReveal>
          </h1>
          <div className="gh-card" style={{ marginTop: 26, borderColor: "var(--accent)" }}>
            <p className="lead" style={{ fontSize: 36, margin: 0 }}>{d.zh}</p>
            <p className="sub" style={{ marginTop: 14, fontSize: 24 }}>{d.desc}</p>
          </div>
          <div className="gh-badges" style={{ marginTop: 22 }}>
            <span className="gh-badge">分类 <b>{d.tag}</b></span>
          </div>
        </div>
      </div>
      <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
