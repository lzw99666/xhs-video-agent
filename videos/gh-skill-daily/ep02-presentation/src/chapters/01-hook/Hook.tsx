import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">Skill 日报 · 第 2 期</div>
        <h1 className="big">
          <MaskReveal show duration={700}>
            <span>AI 写代码，<span className="strike">总在翻车</span></span>
          </MaskReveal>
        </h1>
        <p className="sub" style={{ marginTop: 28 }}>
          <MaskReveal show delay={350} duration={700}>
            <span>有个大佬，把压箱底的技能开源了。</span>
          </MaskReveal>
        </p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><span className="sep">github.com /</span> <b>mattpocock</b> / skills</span>
          </div>
          <div className="gh-body">
            <div className="kicker">它叫</div>
            <h1 className="hero">
              <MaskReveal show duration={700}><span>mattpocock<span className="hl">/skills</span></span></MaskReveal>
            </h1>
            <div className="gh-badges">
              <span className="gh-badge"><b>MIT</b> 开源</span>
              <span className="gh-badge">语言 <b>Shell</b></span>
              <span className="gh-badge">作者 <b>Matt Pocock</b></span>
            </div>
            <p className="sub">TypeScript 老炮，把每天真在用的 AI 编码技能，直接公开。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 2 — data card
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo"><span className="sep">github.com /</span> <b>mattpocock</b> / skills</span>
          <span className="gh-tab">数据</span>
        </div>
        <div className="gh-body">
          <div className="kicker">上线八个多月</div>
          <div className="gh-grid c3" style={{ marginTop: 30 }}>
            <div className="gh-stat"><div className="num accent">28.5万</div><div className="lab">⭐ star</div></div>
            <div className="gh-stat"><div className="num">2.4万</div><div className="lab">fork</div></div>
            <div className="gh-stat"><div className="num">~1140</div><div className="lab">日均 +star（推算）</div></div>
          </div>
          <p className="gh-note">数字为 GitHub API <b>2026-10-11</b> 实测；日均为推算，非官方。</p>
        </div>
      </div>
      <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
