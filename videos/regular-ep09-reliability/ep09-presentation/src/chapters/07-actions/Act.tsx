import { ListStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const FLOW = ["切段", "留卡", "验结果"];

const ITEMS = [
  { label: "切段", value: "每段都能验收" },
  { label: "留卡", value: "查到什么 · 下一步要什么" },
  { label: "验结果", value: "看系统里多了什么" },
];

const COPY: Array<[string, string, string]> = [
  ["能，但要换一种派活方式", "三个动作", "三个动作，正好对上三个失败"],
  ["第一个动作 · 切段", "每段都要能验收", "长流程拆成几段，每段都能单独验"],
  ["第二个动作 · 留卡", "查到什么、下一步要什么", "交接时把信息写在纸上，别靠它记"],
  ["第三个动作 · 验结果", "看系统里多了什么", "别只看它的总结"],
];

/** 07 · 三个动作 —— 先预告三节管道，再逐项点亮清单（1 项 = 1 拍） */
export default function Act({ step }: ChapterStepProps) {
  const [title, foot, note] = COPY[step];
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">那还能不能用</div>
        <h2 className="e9-h2">{title}</h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <PipelineFlow steps={FLOW} activeIndex={-1} />
        ) : (
          <ListStack items={ITEMS} activeIndex={step - 1} />
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>{foot}</span>
        <span className="e9-src">{note}</span>
      </div>
    </div>
  );
}
