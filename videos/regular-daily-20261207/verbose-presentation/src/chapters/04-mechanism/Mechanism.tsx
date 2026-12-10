import { BarChart, ListStack, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Mechanism.css";

export default function MechanismChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="mc scene stage-3band">
        <div className="band-top mc-top">
          <div className="kicker">为什么 · 训练时有个人在打分</div>
          <h2 className="mc-h2">
            两个答案，<span className="mc-em">一个裁判</span>
          </h2>
        </div>

        <div className="band-main mc-main">
          <div className="mc-judge">
            <span className="mc-judge-badge">裁判</span>
            <span className="mc-judge-sub">给两个答案打分</span>
          </div>
          <div className="mc-cards">
            <ListStack
              activeIndex={0}
              items={[
                { label: "答案 A · 300 字", value: "更详细" },
                { label: "答案 B · 50 字", value: "更干净" },
              ]}
            />
          </div>
          <div className="mc-hint">分数高的那一份，通常就是长的那一份</div>
        </div>

        <div className="band-foot">
          <span className="label-mono">它的分数，会回去改模型 · 模型跟着分数学</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="mc scene stage-3band">
        <div className="band-top mc-top">
          <div className="kicker">裁判先看什么</div>
          <h2 className="mc-h2">
            先看<span className="mc-em">长度</span>，再看内容
          </h2>
        </div>

        <div className="band-main mc-main">
          <div className="mc-bars">
            <BarChart bars={[{ label: "长答案 · 300 字", value: 300 }, { label: "短答案 · 50 字", value: 50 }]} activeIndex={0} />
          </div>
          <div className="mc-ruler">
            <span className="mc-ruler-line" />
            <span className="mc-ruler-cap">内容差不多时，长度先赢一票</span>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">偏好模型对长度的敏感度，反复被三篇论文测到（S1 / S2 / S3）</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mc scene stage-3band">
      <div className="band-top mc-top">
        <div className="kicker">分数回去教模型 · 只按长度给分也能复现</div>
        <h2 className="mc-h2">
          写长 <span className="mc-arrow">→</span> 高分 <span className="mc-arrow">→</span> 更敢写长
        </h2>
      </div>

      <div className="band-main mc-main">
        <figure className="mc-shot">
          <img src="/assets/arxiv-length-reward.png" alt="arXiv 摘要：只用长度做奖励也能复现大部分 RLHF 提升" />
          <figcaption className="label-mono">arXiv:2310.03716 摘要 · 2026-12-07 截取</figcaption>
        </figure>
        <div className="mc-loop">
          <LoopArrow label="越写越长" sublabel="奖励模型偏爱长答案" />
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">Singhal, Goyal, Xu, Durrett · COLM 2024</span>
      </div>
    </div>
  );
}
