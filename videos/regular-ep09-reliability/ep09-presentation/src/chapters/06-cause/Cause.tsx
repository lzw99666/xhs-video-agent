import { ChatBubbles, DocStack, Magnifier, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const BUDGET = ["27 次预算", "用掉一半", "没回头", "烧完"];
const RELAY = [
  { role: "user" as const, text: "病历 · 查到 3 项" },
  { role: "ai" as const, text: "门户 · 要那 3 项" },
  { role: "user" as const, text: "…没带过来" },
];

/** 06 · 根因 —— 信息在跨系统时没被记下来 */
export default function Cause({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">为什么</div>
        {step === 0 ? (
          <h2 className="e9-h2">
            查到的，<em>没带走</em>
          </h2>
        ) : step === 1 ? (
          <h2 className="e9-h2">
            也<em>不会回头</em>
          </h2>
        ) : (
          <h2 className="e9-h2">
            所以问题不在<em>脑子</em>
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <div className="e9-pair">
            <Magnifier label="病历 · 查到 3 项" />
            <DocStack label="没记下来" />
          </div>
        ) : step === 1 ? (
          <TimelineRail ticks={BUDGET} activeIndex={3} />
        ) : (
          <ChatBubbles messages={RELAY} activeIndex={2} />
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>
          {step === 0
            ? "后面到保险门户要用，中间丢了"
            : step === 1
              ? "跑到一半，步数预算没了"
              : "在交接"}
        </span>
        <span className="e9-src">来源：Stanford HAI · coordination failures</span>
      </div>
    </div>
  );
}
