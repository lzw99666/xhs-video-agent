import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 07 · 谁该装 */
export default function ForYou(_props: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">分数高 ≠ 你该装</span>
        <span className="g-spacer" />
        <span className="g-mono">who / not who</span>
      </div>
      <div className="band-main">
        <div className="g-two is-tall">
          <div className="g-panel is-yes">
            <h4>该装</h4>
            <div style={{ position: "relative", width: "100%", height: 420 }}>
              <div className="viz-fill">
                <ListStack
                  items={[{ label: "自己写落地页" }, { label: "自己写定价页" }, { label: "手上没有营销同事" }]}
                  activeIndex={2}
                />
              </div>
            </div>
          </div>
          <div className="g-panel is-no">
            <h4>别装</h4>
            <ul>
              <li>
                <span className="g-mark no">✗</span>已经有一套固定打法
              </li>
              <li>
                <span className="g-mark no">✗</span>只想要一句 slogan
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-rule-red">
          只想要一句 slogan，那是文案需求，不是判断需求 —— <strong>它给的是判断</strong>
        </p>
      </div>
    </div>
  );
}
