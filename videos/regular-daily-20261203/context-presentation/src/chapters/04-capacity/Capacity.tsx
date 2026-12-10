import { ListStack, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Capacity.css";

export default function CapacityChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cp-scene stage-3band">
        <div className="band-top">
          <div className="kicker">换更大的桌子？</div>
          <h2 className="cp-h2">
            宣称 12.8 万，有效 <em>6.4 万</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="cp-shot">
            <img src="/assets/ruler-table.png" alt="RULER 仓库结果表：Claimed Length 与 Effective Length 两列" />
            <div className="cp-box" />
            <div className="cp-mag">
              <Magnifier label="表里四行" />
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">RULER · 17 个模型 · 只有一半在 32K 真合格</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cp-scene stage-3band">
      <div className="band-top">
        <div className="kicker">也不是老模型才这样</div>
        <h2 className="cp-h2">
          18 个模型，<em>照样漏</em>
        </h2>
      </div>
      <div className="band-main viz-fill">
        <ListStack
          items={[
            { label: "测了多少模型", value: "18 个" },
            { label: "跑了多少次调用", value: "194,480 次" },
            { label: "最笨的任务", value: "也漏" },
            { label: "换模型能躲掉吗", value: "躲不掉" },
          ]}
          activeIndex={2}
        />
      </div>
      <div className="band-foot">
        <span className="label-mono">Chroma 报告 2025 · 含 GPT-4.1 / Claude 4 / Gemini 2.5 / Qwen3</span>
      </div>
    </div>
  );
}
