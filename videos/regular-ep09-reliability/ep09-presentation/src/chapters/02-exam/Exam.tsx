import { DocStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const CHAIN = ["打开病历", "翻出旧片", "对上化验", "下单", "写记录"];

/** 02 · 考试 vs 干活 —— 一条五节管道：先全亮，再断在第三节 */
export default function Exam({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">同样的题，两种考法</div>
        {step === 0 ? (
          <h2 className="e9-h2">
            考试考的是，<em>选哪个答案</em>
          </h2>
        ) : step === 1 ? (
          <h2 className="e9-h2">
            干活是<em>另一回事</em>
          </h2>
        ) : (
          <h2 className="e9-h2">
            少一步，整件事就<em>废了</em>
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <DocStack label="一张卷子 · 选一个答案" />
        ) : (
          <PipelineFlow steps={CHAIN} activeIndex={step === 1 ? 4 : 2} />
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>
          {step === 0
            ? "选对就得分"
            : step === 1
              ? "五步走完，才算办完一件事"
              : "只看一句话打分，也看不出它废在哪"}
        </span>
        <span className="e9-src">来源：Stanford HAI · Tasks Are Workflows</span>
      </div>
    </div>
  );
}
