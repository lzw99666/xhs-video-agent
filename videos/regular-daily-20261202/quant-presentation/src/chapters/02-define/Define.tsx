import { BarChart, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Define.css";

const SIZES = [
  { label: "Q8_0 8.54G", value: 8.54 },
  { label: "Q6_K 6.6G", value: 6.6 },
  { label: "Q4_K_M 4.92G", value: 4.92 },
  { label: "Q2_K 3.18G", value: 3.18 },
];

export default function DefineChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="qdf-scene stage-3band">
        <div className="band-top">
          <div className="kicker">量化是什么</div>
          <h2 className="qdf-h2">
            16 位 → <em>4 位</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <BarChart
            bars={[
              { label: "16 位", value: 16 },
              { label: "4 位", value: 4 },
            ]}
            activeIndex={1}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">每个参数少存 12 位 · 模型体积随之缩小</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="qdf-scene stage-3band">
        <div className="band-top">
          <div className="kicker">一个比喻</div>
          <h2 className="qdf-h2">尺子换了刻度</h2>
        </div>
        <div className="band-main viz-fill qdf-rail">
          <ListStack
            items={[
              { label: "毫米刻度", value: "1.2345" },
              { label: "厘米刻度", value: "1.2" },
            ]}
            activeIndex={1}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">量得粗了，但一把尺省三倍空间</span>
        </div>
      </div>
    );
  }

  return (
    <div className="qdf-scene stage-3band">
      <div className="band-top">
        <div className="kicker">同一模型 · 四个体积</div>
        <h2 className="qdf-h2 qdf-h2-sm">文件列表不会骗人</h2>
      </div>
      <div className="band-main viz-fill qdf-split">
        <figure className="qdf-shot">
          <img src="/assets/hf-gguf-tree.png" alt="Hugging Face 上 Llama-3.1-8B 的 GGUF 文件列表与体积" />
          <figcaption>huggingface.co/bartowski/Meta-Llama-3.1-8B-Instruct-GGUF · 2026-12-02 截</figcaption>
        </figure>
        <BarChart bars={SIZES} activeIndex={2} />
      </div>
      <div className="band-foot">
        <span className="label-mono">同一份权重：Q8 8.54G · Q6 6.6G · Q4 4.92G · Q2 3.18G</span>
      </div>
    </div>
  );
}
