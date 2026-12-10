import { Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="tk-hook stage-3band">
        <div className="band-top">
          <div className="kicker">常规 · 2026-12-04</div>
          <h1 className="tk-h1">
            同一句话，
            <br />
            三个<em>答案</em>
          </h1>
        </div>
        <div className="band-main viz-fill">
          <div className="tk-answers">
            <div className="tk-q">介绍一下费曼</div>
            {["费曼 1918 年生于纽约皇后区。", "费曼出生在纽约市。", "理查德·费曼，美国纽约人。"].map((a, i) => (
              <div className="tk-ans" key={i}>
                <span className="tk-run">第 {i + 1} 次</span>
                <div className="tk-bubble">{a}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">同一句提示，连发三次，没改一个字</span>
        </div>
      </div>
    );
  }

  return (
    <div className="tk-hook stage-3band">
      <div className="band-top">
        <div className="kicker">先看数</div>
        <h2 className="tk-h2">
          1000 次 <em>→</em> 80 种
        </h2>
      </div>
      <div className="band-main viz-fill">
        <div className="tk-split">
          <figure className="tk-shot">
            <img
              src="/assets/tm-exp.png"
              alt="Thinking Machines 博客实验段：1000 次补全得到 80 种答案，前 102 个 token 相同，第 103 个开始分叉"
            />
            <figcaption className="label-mono">Thinking Machines · 2025-09 · 实验原文</figcaption>
            <div className="tk-mag">
              <Magnifier label="第 103 个 token" />
            </div>
          </figure>
          <div className="tk-stats">
            <div className="tk-stat">
              <span className="tk-stat-n">102</span>
              <span className="tk-stat-k">前 102 个 token 完全一致</span>
            </div>
            <div className="tk-stat tk-stat--on">
              <span className="tk-stat-n">103</span>
              <span className="tk-stat-k">第 103 个开始分叉</span>
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">Qwen3-235B · temperature=0 · 提示「介绍一下费曼」</span>
      </div>
    </div>
  );
}
