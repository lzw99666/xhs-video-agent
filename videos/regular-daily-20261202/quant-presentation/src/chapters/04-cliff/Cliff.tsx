import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Cliff.css";

export default function CliffChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="qcl-scene stage-3band">
        <div className="band-top">
          <div className="kicker">断崖</div>
          <h2 className="qcl-h2">
            4 位是<em>底线</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <BarChart
            bars={[
              { label: "Q6 +0.1%", value: 0.1 },
              { label: "Q5 +0.2%", value: 0.2 },
              { label: "Q4 +0.9%", value: 0.9 },
              { label: "Q3 +4.1%", value: 4.1 },
              { label: "Q2 +14.7%", value: 14.7 },
            ]}
            activeIndex={4}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">Q3 +4.1% · Q2 +14.7% · 再往下不是变慢，是答非所问</span>
        </div>
      </div>
    );
  }

  return (
    <div className="qcl-scene stage-3band">
      <div className="band-top">
        <div className="kicker">回到 8G 卡</div>
        <h2 className="qcl-h2 qcl-h2-sm">能装多大</h2>
      </div>
      <div className="band-main viz-fill">
        <BarChart
          bars={[
            { label: "7B Q4 4G", value: 4 },
            { label: "14B Q4 8G", value: 8 },
            { label: "8G 卡", value: 8 },
          ]}
          activeIndex={1}
        />
      </div>
      <div className="band-foot">
        <span className="label-mono">7B 能进 · 14B 装不下，除非挪一部分层到内存</span>
      </div>
    </div>
  );
}
