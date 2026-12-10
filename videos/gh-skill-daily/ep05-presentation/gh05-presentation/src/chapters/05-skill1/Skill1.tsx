import type { ChapterStepProps } from "../../registry/types";
import { CardGrid } from "../../components/viz";

/** 05 · 第一件事：三道题 */
export default function Skill1({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">每个技能三道题</span>
          <span className="g-spacer" />
          <span className="g-mono">3 / skill</span>
        </div>
        <div className="band-main">
          <div style={{ position: "relative", width: "100%", height: 780 }}>
            <div className="viz-fill">
              <CardGrid
                items={["直接问：我要更多转化", "绕着问：这页为什么没人填", "擦边：定价页该留几个字段"]}
                cols={1}
                activeIndex={2}
              />
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            第三道叫擦边（near-miss）—— <strong>另加 12 条非营销题，专抓误触发</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">擦边最狠：看着像，其实该别人接</span>
        <span className="g-spacer" />
        <span className="g-mono">near-miss</span>
      </div>
      <div className="band-main">
        <div className="g-ask-stage">
          <div className="g-ask-card">
            <span className="g-ask-tag">用户问</span>
            <p className="g-ask-text">定价页上的表单，该留几个字段？</p>
          </div>
          <div className="g-route">
            <div className="g-skill-card is-right">
              <span className="g-skill-name">cro</span>
              <span className="g-skill-sub">转化率 · 该它接</span>
              <span className="g-skill-badge">答对</span>
            </div>
            <div className="g-skill-card is-wrong">
              <span className="g-skill-name">copywriting</span>
              <span className="g-skill-sub">写文案 · 抢过去就错了</span>
              <span className="g-skill-badge">挑错</span>
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          <strong>写成文案题，就被写文案的抢走了</strong> —— 这就是擦边题要拦的
        </p>
      </div>
    </div>
  );
}
