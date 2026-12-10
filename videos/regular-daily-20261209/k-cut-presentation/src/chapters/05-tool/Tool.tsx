import { DocStack, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Tool.css";

export default function ToolChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="tl scene stage-3band">
        <div className="band-top tl-top">
          <div className="kicker">它不是查，是背</div>
          <h2 className="tl-h2">
            背的是<span className="tl-em">学完那一刻</span>读过的文字
          </h2>
        </div>

        <div className="band-main tl-main">
          <div className="tl-stack">
            <DocStack label="训练时读过的文字" />
          </div>
          <div className="tl-side">
            <div className="tl-card">
              <div className="tl-card-key">参数</div>
              <div className="tl-card-val">学完存下的数字，之后不再改</div>
            </div>
            <div className="tl-line">
              <span className="tl-line-dot" />
              回答全部来自这堆旧材料
            </div>
            <div className="tl-line tl-line--warn">
              <span className="tl-line-dot" />
              你问的昨天，它没读过
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">它答的，都是它读过的</span>
        </div>
      </div>
    );
  }

  return (
    <div className="tl scene stage-3band">
      <div className="band-top tl-top">
        <div className="kicker">联网是怎么回事</div>
        <h2 className="tl-h2">
          把网页<span className="tl-em">塞进这一轮</span>，再照着念
        </h2>
      </div>

      <div className="band-main tl-main tl-main--pipe">
        <div className="tl-quote">
          <span className="tl-quote-en">
            search results are made available to the model <i>before</i> it generates a response
          </span>
          <span className="tl-quote-cn">搜索结果在生成回答之前，才交给它</span>
        </div>
        <div className="tl-flow">
          {["你问", "搜出网页", "塞进这一轮", "生成回答"].map((t, i) => (
            <div key={t} className={i === 2 ? "tl-node tl-node--on" : "tl-node"}>
              <span className="tl-node-idx">{i + 1}</span>
              <span className="tl-node-txt">{t}</span>
              {i === 1 ? <Magnifier className="tl-node-mag" /> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">OpenAI 搜索工具指南 · developers.openai.com · 2026-12-09 自截</span>
      </div>
    </div>
  );
}
