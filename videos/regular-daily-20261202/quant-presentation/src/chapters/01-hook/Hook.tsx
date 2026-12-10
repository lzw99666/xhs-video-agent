import { BarChart, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="qhk-scene stage-3band">
        <div className="band-top">
          <div className="kicker">常规 · 2026-12-02</div>
          <h1 className="qhk-h">
            8G 显卡跑 <em>4bit</em>，模型笨多少
          </h1>
        </div>
        <div className="band-main viz-fill">
          <BarChart
            bars={[
              { label: "F32 32.1G", value: 32.1 },
              { label: "Q4_K_M 4.9G", value: 4.9 },
            ]}
            activeIndex={1}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">你手里要是 8G 卡 · 这条决定你下哪个模型</span>
        </div>
      </div>
    );
  }

  return (
    <div className="qhk-scene stage-3band">
      <div className="band-top">
        <div className="kicker">先给数</div>
        <h2 className="qhk-h2">Q4：只掉 0.9%</h2>
      </div>
      <div className="band-main viz-fill">
        <ListStack
          items={[
            { label: "困惑度", value: "+0.9%" },
            { label: "体积", value: "30%" },
            { label: "文件", value: "32.1G → 4.9G" },
          ]}
          activeIndex={1}
        />
      </div>
      <div className="band-foot">
        <span className="label-mono">llama.cpp PR #1684 · LLaMA 7B / wikitext</span>
      </div>
    </div>
  );
}
