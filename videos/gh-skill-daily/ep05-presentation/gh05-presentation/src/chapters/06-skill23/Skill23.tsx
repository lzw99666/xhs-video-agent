import type { ChapterStepProps } from "../../registry/types";
import { BarChart, CardGrid } from "../../components/viz";
import resultsTable from "../../assets/results-table.png";

/** 06 · 第二三件事：判分与成绩 */
export default function Skill23({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">判分六种</span>
          <span className="g-spacer" />
          <span className="g-mono">6 outcomes</span>
        </div>
        <div className="band-main">
          <div style={{ position: "relative", width: "100%", height: 800 }}>
            <div className="viz-fill">
              <CardGrid
                items={["答对", "挑错自家技能", "挑到别家的技能", "没触发", "误触发", "跑挂了"]}
                cols={2}
                activeIndex={4}
              />
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            前三种算对错，后三种是事故 —— <strong>跑挂的不计入分数</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">它自己公布的成绩</span>
        <span className="g-spacer" />
        <span className="g-mono">判断类问法 · %</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 470 }}>
            <div className="viz-fill">
              <BarChart
                bars={[
                  { label: "只有本包", value: 73.6 },
                  { label: "再装 90 个技能", value: 58.5 },
                  { label: "改完描述", value: 97.2 },
                ]}
                activeIndex={1}
              />
            </div>
          </div>
          <div className="g-shot-strip">
            <img
              src={resultsTable}
              alt="evals/triggers/README.md 的结果表：heldout3 判断类问法在加装 90 个其它技能时从 58.5% / 62.3% 提升到 96.2% / 97.2%"
            />
          </div>
          <p className="g-noise-line">同一批题重跑三次：80.2 / 84.0 / 87.7</p>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          <strong>单次几个点的涨跌不算数</strong> · 结果表与噪声段均为仓库自述（Sonnet · 2026-11-09）
        </p>
      </div>
    </div>
  );
}
