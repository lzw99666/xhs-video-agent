import type { ChapterStepProps } from "../../registry/types";
import { PipelineFlow, TimelineRail } from "../../components/viz";

/** 06 · 技能②③：database-lookup / statistical-analysis */
export default function Skill23({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">database-lookup · 80 个库</span>
          <span className="g-spacer" />
          <span className="g-mono">provenance</span>
        </div>

        <div className="band-main">
          <div className="g-stack">
            <div className="g-dbgrid">
              {[
                "PubChem",
                "ChEMBL",
                "UniProt",
                "COSMIC",
                "ClinicalTrials",
                "FRED",
                "USPTO",
                "DepMap",
                "PrimeKG",
                "OpenAlex",
                "DataCite",
                "NCBI",
              ].map((d) => (
                <span key={d} className="g-db">
                  {d}
                </span>
              ))}
            </div>

            <div className="g-flow-box short">
              <PipelineFlow
                activeIndex={step}
                steps={["写清检索条件", "逐页翻完", "交出可复现记录"]}
              />
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            缺关键条件先问，<strong>不许猜</strong> · 出处跟结果一起交
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">statistical-analysis · 先查假设</span>
        <span className="g-spacer" />
        <span className="g-mono">APA</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-rail-box">
            <TimelineRail
              activeIndex={step + 1}
              ticks={["估计量", "假设", "效应量", "APA 报告"]}
            />
          </div>
          <div className="g-note-red">
            <span className="g-note-k">SKILL.md 原文</span>
            <span className="g-note-t">数值检查 ≠ 假设成立</span>
            <span className="g-note-s">它不替你下结论</span>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          「Numerical screens cannot certify assumptions」 —— <strong>仓库自写的边界</strong>
        </p>
      </div>
    </div>
  );
}
