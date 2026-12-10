import { ListStack, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const CONTRAST = [
  { label: "医生执照考试", value: "接近满分" },
  { label: "真实工作流 · 一次完成", value: "46%" },
];

/** 01 · 钩子 —— 考试满分 vs 真活 46%，焦点从上行落到下行的数字 */
export default function Hook({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">第 11 篇 · AI 学习笔记</div>
        {step === 0 ? (
          <h1 className="e9-h1">
            AI 考执照<em>快满分</em>了
          </h1>
        ) : (
          <h2 className="e9-h2">
            它不缺<em>脑子</em>
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <ListStack items={CONTRAST} activeIndex={1} />
        ) : (
          <LoopArrow label="它不缺脑子" sublabel="缺的是把事办完" />
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>{step === 0 ? "真活：100 个长任务，一次只成 46%" : "这一句是全片的论点"}</span>
        <span className="e9-src">来源：Stanford HAI · 2026-10-19</span>
      </div>
    </div>
  );
}
