import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function WhatChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><b>mattpocock</b> / skills</span>
            <span className="gh-tab">是什么</span>
          </div>
          <div className="gh-body">
            <div className="kicker">定位</div>
            <h1 className="hero">
              <MaskReveal show duration={700}><span>Skills for <span className="hl">Real</span> Engineers</span></MaskReveal>
            </h1>
            <div className="gh-badges" style={{ marginTop: 26 }}>
              <span className="gh-badge">作者 <b>Matt Pocock</b></span>
              <span className="gh-badge">TypeScript <b>教育者</b></span>
              <span className="gh-badge">Total TypeScript / aihero.dev</span>
            </div>
            <p className="sub">他把自己每天真在用的 AI 编码技能，直接公开。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">原话</div>
        <div className="gh-quote">
          <MaskReveal show duration={800}>
            <span>“My agent skills that I use every day to do <span className="hl">real engineering</span>”</span>
          </MaskReveal>
        </div>
        <p className="sub" style={{ marginTop: 24 }}>—— 不是玩具，是他干活真在用的那套。</p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">重点在这句</div>
        <h1 className="big">
          <MaskReveal show duration={700}>
            <span className="hl">not vibe coding</span>
          </MaskReveal>
        </h1>
        <p className="sub" style={{ marginTop: 24 }}>他要的是真工程，不是瞎写那一套。</p>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">对你意味着什么</div>
        <h1 className="hero" style={{ maxWidth: "20ch" }}>
          <MaskReveal show duration={700}>
            <span>你用 AI 写代码，<span className="hl">它先帮你立规矩</span>。</span>
          </MaskReveal>
        </h1>
      </div>
    );
  }

  // step 4 — mechanism
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo"><b>mattpocock</b> / skills</span>
          <span className="gh-tab">来源</span>
        </div>
        <div className="gh-body">
          <div className="kicker">不是教程拼的</div>
          <div className="gh-grid c2">
            <div className="gh-card">
              <div className="gh-quote" style={{ border: "none", background: "transparent", padding: 0, fontSize: 26 }}>
                来自作者的 <span className="mono" style={{ color: "var(--accent)" }}>.agents</span> 目录
              </div>
              <p className="sub" style={{ marginTop: 12, fontSize: 22 }}>是他真在用的 agent 配置，不是网上抄的合集。</p>
            </div>
            <div className="gh-card">
              <div className="gh-list">
                <div className="gh-item"><span className="mark">✓</span> 小而可改</div>
                <div className="gh-item"><span className="mark">✓</span> 可组合</div>
                <div className="gh-item"><span className="mark">✓</span> 适配任意模型</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
