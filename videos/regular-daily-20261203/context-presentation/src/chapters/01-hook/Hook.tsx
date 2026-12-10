import { BrowserWindow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="lh-scene stage-3band">
        <div className="band-top">
          <div className="kicker">常规 · 2026-12-03</div>
          <h1 className="lh-h">
            128K 上下文，
            <br />
            AI 只看<em>两头</em>
          </h1>
        </div>
        <div className="band-main viz-fill">
          <div className="lh-doc">
            <BrowserWindow url="一份 30 页的长文档.pdf" highlight={2} />
            <div className="lh-blind">
              <span className="lh-blind-tag">第 3 段</span>
              <span className="lh-blind-word">这段，没看见</span>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">你给 AI 一份长文档，关键那句塞在第三段</span>
        </div>
      </div>
    );
  }

  return (
    <div className="lh-scene stage-3band">
      <div className="band-top">
        <div className="kicker">先看数</div>
        <h2 className="lh-h2">
          75.8<em>%</em> → 53.8<em>%</em>
        </h2>
      </div>
      <div className="band-main viz-fill">
        <div className="lh-split">
          <figure className="lh-shot">
            <img src="/assets/fig-ucurve.png" alt="论文图 1：20 篇文档下 GPT-3.5-Turbo 准确率随答案位置的 U 型曲线" />
            <figcaption className="label-mono">论文 Figure 1 · 20 篇文档 ≈ 4K token</figcaption>
          </figure>
          <div className="lh-stats">
            <div className="lh-stat">
              <span className="lh-stat-k">答案放开头</span>
              <span className="hero-num">75.8%</span>
            </div>
            <div className="lh-stat lh-stat--on">
              <span className="lh-stat-k">放到中间</span>
              <span className="hero-num">53.8%</span>
            </div>
            <div className="lh-stat lh-stat--base">
              <span className="lh-stat-k">一篇文档都不给</span>
              <span className="hero-num">56.1%</span>
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">GPT-3.5-Turbo · 20 篇文档里只有 1 篇含答案</span>
      </div>
    </div>
  );
}
