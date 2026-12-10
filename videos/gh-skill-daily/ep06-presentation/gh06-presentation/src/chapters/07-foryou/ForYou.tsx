import type { ChapterStepProps } from "../../registry/types";
import { CardGrid } from "../../components/viz";

/** 07 · 谁该装 */
export default function ForYou(_props: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">先分清你手上有没有「一个站」</span>
        <span className="g-spacer" />
        <span className="g-mono">for you?</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", aspectRatio: "1.364" }}>
            <div className="viz-fill">
              <CardGrid items={["自己做的站", "接单做的站", "公司没人管的站"]} cols={3} activeIndex={2} />
            </div>
          </div>
          <div className="g-chips">
            <span className="g-chip on">✓ 该装：这三种站</span>
            <span className="g-chip">✕ 别装：还没上线的</span>
            <span className="g-chip">✕ 内部工具</span>
            <span className="g-chip">✕ 只想听概念</span>
          </div>
          <p className="g-foot-note" style={{ textAlign: "center", marginTop: 4 }}>
            判据只有一条：<strong>你有没有一个希望被搜到的页面</strong>
          </p>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">装不装看这件事，不看你会不会写代码，也不看站大站小</p>
      </div>
    </div>
  );
}
