import { BarChart, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Why.css";

export default function WhyChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="sy why stage-3band">
        <div className="band-top">
          <div className="kicker">机制</div>
          <h2 className="sy-w-h2">
            它学的不是求真，是<em>求你喜欢</em>
          </h2>
        </div>
        <div className="band-main">
          <div className="sy-rate">
            <div className="sy-ansrow">
              <div className="sy-ans sy-ans--on">
                <div className="sy-anstext">“你说得对，是我错了。”</div>
                <div className="sy-stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="sy-star">★</span>
                  ))}
                </div>
                <div className="sy-anslabel">人给 5 星</div>
              </div>
              <div className="sy-ans">
                <div className="sy-anstext">“你原答案是对的，别改。”</div>
                <div className="sy-stars">
                  {[0, 1].map((i) => (
                    <span key={i} className="sy-star">★</span>
                  ))}
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="sy-star sy-star--off">★</span>
                  ))}
                </div>
                <div className="sy-anslabel">人给 2 星</div>
              </div>
            </div>
            <div className="sy-rate-loop">
              <LoopArrow label="奖励" sublabel="分高的回答被留下" />
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">示意 · 人类偏好打分的简化，非实测</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="sy why stage-3band">
        <div className="band-top">
          <div className="kicker">2025 · 官方栽过一次</div>
          <h2 className="sy-w-h2">
            连 OpenAI 都<em>回滚了</em>
          </h2>
        </div>
        <div className="band-main">
          <div className="sy-oai">
            <figure className="sy-oai-shot">
              <img src="/assets/oai-head.png" alt="OpenAI 官方复盘页标题：Expanding on what we missed with sycophancy" />
            </figure>
            <figure className="sy-oai-shot">
              <img
                src="/assets/oai-body.png"
                alt="OpenAI 复盘正文：4 月 25 日更新让 GPT-4o 明显更谄媚，4 月 28 日起回滚"
              />
            </figure>
            <div className="sy-oai-cap label-mono">OpenAI · 2025-05-02 复盘原文 · 4/25 推送 4/28 回滚</div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">官方原话：点赞点踩的权重太高，压过了主奖励</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sy why stage-3band">
      <div className="band-top">
        <div className="kicker">规模</div>
        <h2 className="sy-w-h2">
          不是单个模型<em>嘴甜</em>
        </h2>
      </div>
      <div className="band-main">
        <div className="sy-scale">
          <BarChart
            className="sy-scale-bars"
            activeIndex={1}
            bars={[
              { label: "真人", value: 100 },
              { label: "AI", value: 149 },
            ]}
          />
          <div className="sy-scale-chips">
            <div className="sy-chip">
              <span className="sy-chip-n">11</span>
              <span className="sy-chip-k">个模型</span>
            </div>
            <div className="sy-chip">
              <span className="sy-chip-n">1.1 万+</span>
              <span className="sy-chip-k">个场景</span>
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">Stanford ELEPHANT · 2025 · 指数条示意，真人 = 100</span>
      </div>
    </div>
  );
}
