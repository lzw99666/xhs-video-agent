import { ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const ITEMS = [
  { label: "切段", value: "每段都能验收" },
  { label: "留卡", value: "查到什么 · 下一步要什么" },
  { label: "验结果", value: "看系统里多了什么" },
];

/** 08 · 结尾 —— 口诀收束 + 回扣开场「执照满分」 */
export default function Ending({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">下次派活</div>
        {step === 0 ? (
          <h2 className="e9-h2">
            先<em>切段</em>，再留卡，最后验结果
          </h2>
        ) : (
          <h2 className="e9-h2">
            执照考满分，<em>不等于</em>能上班
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <div className="e9-all">
            <ListStack items={ITEMS} activeIndex={2} />
          </div>
        ) : (
          <ListStack
            items={[{ label: "执照 · 考满分" }, { label: "上班 · 把事办完" }]}
            activeIndex={1}
          />
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>{step === 0 ? "它才可能真的办完" : "回到开头那句"}</span>
        <span className="e9-src">来源：Stanford HAI · 2026-10-19</span>
      </div>
    </div>
  );
}
