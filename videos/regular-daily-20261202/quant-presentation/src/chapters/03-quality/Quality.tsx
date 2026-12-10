import { BarChart, ListStack, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Quality.css";

export default function QualityChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="qql-scene stage-3band">
        <div className="band-top">
          <div className="kicker">质量账</div>
          <h2 className="qql-h2">
            5.91 → <em>5.96</em>
          </h2>
        </div>
        <div className="band-main viz-fill qql-split">
          <figure className="qql-shot">
            <img src="/assets/gh-pr-table.png" alt="llama.cpp PR 1684 性能表：7B 各量化档的 perplexity 与文件体积" />
            <figcaption>github.com/ggml-org/llama.cpp/pull/1684 · 2026-12-02 截</figcaption>
          </figure>
          <BarChart
            bars={[
              { label: "F16 5.9066", value: 5.9066 },
              { label: "Q4_K_M 5.9601", value: 5.9601 },
            ]}
            activeIndex={1}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">LLaMA 7B · wikitext · 困惑度越低越好 · 相对涨幅 0.91%</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="qql-scene stage-3band">
        <div className="band-top">
          <div className="kicker">0.9% 是什么概念</div>
          <h2 className="qql-h2 qql-h2-sm">差值只有 +0.05</h2>
        </div>
        <div className="band-main viz-fill qql-split2">
          <Magnifier label="5.9601 − 5.9066 = +0.05" />
          <div className="qql-notes">
            <div className="qql-note">
              <span className="qql-k">同一模型内</span>
              <span className="qql-v">可以横向比较</span>
            </div>
            <div className="qql-note">
              <span className="qql-k">跨模型</span>
              <span className="qql-v">不能直接比</span>
            </div>
            <p className="qql-p">日常对话听不出来，但数字、日期、代码会露馅。</p>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">困惑度 = 猜下一个词时的意外程度</span>
        </div>
      </div>
    );
  }

  return (
    <div className="qql-scene stage-3band">
      <div className="band-top">
        <div className="kicker">更反直觉的一条</div>
        <h2 className="qql-h2 qql-h2-sm">同样显存，换大的</h2>
      </div>
      <div className="band-main viz-fill qql-boxes">
        <ListStack
          items={[
            { label: "60B · 4bit", value: "占一样多" },
            { label: "30B · 8bit", value: "占一样多" },
          ]}
          activeIndex={0}
        />
      </div>
      <div className="band-foot">
        <span className="label-mono">Dettmers, ICML 2023 · 3.5 万组实验 · 显存不够时，先换大模型，别先降精度</span>
      </div>
    </div>
  );
}
