import { ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const MAIN = [
  { label: "最好模型", value: "46%" },
  { label: "开源最好", value: "19%" },
];
const STABLE = [
  { label: "一次做对", value: "46%" },
  { label: "三次全对", value: "28%" },
];
const BOTH = [
  { label: "临床那套", value: "46%" },
  { label: "行政那套", value: "36.3%" },
];

/** 04 · 分数 —— 双柱对比逐拍换数据，最后一拍给两套的对照与限定语 */
export default function Numbers({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">结果</div>
        {step === 0 ? (
          <h2 className="e9-h2">
            临床那套：<em>46%</em>
          </h2>
        ) : step === 1 ? (
          <h2 className="e9-h2">
            更难看的是<em>稳定</em>
          </h2>
        ) : (
          <h2 className="e9-h2">
            行政那套：<em>36.3%</em>
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <ListStack items={MAIN} activeIndex={0} />
        ) : step === 1 ? (
          <ListStack items={STABLE} activeIndex={1} />
        ) : (
          <ListStack items={BOTH} activeIndex={0} />
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>
          {step === 0
            ? "开源里最好的，只有 19%"
            : step === 1
              ? "敢不敢让它自己跑，看的是这个数"
              : "口径不同，只看方向：都不到一半"}
        </span>
        <span className="e9-src">来源：Stanford HAI · PhysicianBench / HealthAdminBench</span>
      </div>
    </div>
  );
}
