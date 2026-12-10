import type { ChapterStepProps } from "../../registry/types";

/** 07 · 谁该装 */
export default function ForYou({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">谁该装</span>
        <span className="g-spacer" />
        <span className="g-mono">step {step + 1}</span>
      </div>
      <div className="band-main">
        <div className="g-two">
          <div className="g-panel">
            <h4>装</h4>
            <ul>
              <li>
                <span className="g-mark yes">+</span>要给别人讲系统
              </li>
              <li>
                <span className="g-mark yes">+</span>接手陌生仓库
              </li>
              <li>
                <span className="g-mark yes">+</span>写方案要配图
              </li>
            </ul>
          </div>
          <div className="g-panel">
            <h4>别装</h4>
            <ul>
              <li>
                <span className="g-mark no">−</span>本来就不画图
              </li>
              <li>
                <span className="g-mark no">−</span>团队已有架构文档工具
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-rule-red">它保的是图和来源对得上，不保架构对。</p>
      </div>
    </div>
  );
}
