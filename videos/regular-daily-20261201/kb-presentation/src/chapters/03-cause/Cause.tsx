import { Magnifier, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./cause.css";

export default function Cause({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cs stage-3band">
        <div className="band-top cs-top">
          <div className="cs-kick">RAG · 检索增强</div>
          <h2 className="cs-h2">
            它只有 <em>三步</em>
          </h2>
        </div>

        <div className="band-main cs-main">
          <PipelineFlow
            steps={["切块", "变成一串数字（向量）", "找最像的几块"]}
            activeIndex={2}
          />
        </div>

        <div className="band-foot cs-foot">
          <span>第三步只比较"块里有什么字"，块外的东西它看不到</span>
          <span className="cs-src">RAG = Retrieval-Augmented Generation</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cs stage-3band">
      <div className="band-top cs-top">
        <div className="cs-kick">一张纸条</div>
        <h2 className="cs-h2">
          它不知道这钱<em>是谁的</em>
        </h2>
      </div>

      <div className="band-main cs-main2">
        <div className="cs-mag">
          <Magnifier label="该费用不予退还" />
        </div>
        <ul className="cs-lost">
          <li>哪项费用？</li>
          <li>哪份合同？</li>
          <li>哪个时间段？</li>
          <li className="cs-lost-note">原文在上一段，切块时被留在另一张纸上</li>
        </ul>
      </div>

      <div className="band-foot cs-foot">
        <span>块里没有的，向量里也没有 —— 模型只能顺着字面猜</span>
        <span className="cs-src">示意，非真实界面</span>
      </div>
    </div>
  );
}
