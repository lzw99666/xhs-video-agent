import { PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d07.css";

/**
 * 06 · 顺序反过来（1 步）
 * 回收开头：同一张卡，三个抽屉都算一遍就能装
 */
export default function Close({ step }: ChapterStepProps) {
  return (
    <div className="d07-scene stage-3band">
      <div className="band-top">
        <div>
          <div className="d07-kick">跟大多数人反着来</div>
          <h1 className="d07-h1">
            先看显存，最后 <em>挑模型</em>
          </h1>
        </div>
      </div>

      <div className="band-main">
        <div className="d07-split" style={{ alignItems: "center" }}>
          <div className="viz-fill" style={{ height: "94%" }}>
            <PipelineFlow steps={["1 先看显存", "2 再定位数", "3 最后挑模型"]} activeIndex={step + 2} />
          </div>
          <div className="d07-col" style={{ justifyContent: "center", gap: 22 }}>
            <div className="d07-mem">
              <div className="d07-mem-fill" style={{ width: "72%" }} />
              <div className="d07-mem-text">
                <span>8 GB 显存</span>
                <span>已用 72%</span>
              </div>
            </div>
            <div className="d07-mem-cap">同一张卡，没有变强 —— 是三个抽屉终于算全了</div>
          </div>
        </div>
      </div>

      <div className="band-foot d07-foot">
        <span>那张卡没变强，是账算清了</span>
        <span className="d07-src">回收开头</span>
      </div>
    </div>
  );
}
