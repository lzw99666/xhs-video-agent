import { ListStack, LoopArrow, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="qac-scene stage-3band">
        <div className="band-top">
          <div className="kicker">下模型</div>
          <h2 className="qac-h2">
            认准 <em>Q4_K_M</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <Terminal
            title="ollama · 核对量化等级"
            lines={[
              "$ ollama show qwen2.5:7b",
              "  quantization_level    Q4_K_M",
              "  parameters            7.6B",
              "K = 分组压缩   M = 中等档",
            ]}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">Ollama 默认即 Q4_K_M · 下载前先看清后缀</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="qac-scene stage-3band">
        <div className="band-top">
          <div className="kicker">例外</div>
          <h2 className="qac-h2 qac-h2-sm">这几类活，别省</h2>
        </div>
        <div className="band-main viz-fill">
          <ListStack
            items={[
              { label: "数字", value: "Q6 / Q8 复核" },
              { label: "日期", value: "Q6 / Q8 复核" },
              { label: "代码", value: "Q6 / Q8 复核" },
            ]}
            activeIndex={0}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">同一组测试里，Q6 只涨 0.07%，几乎无损</span>
        </div>
      </div>
    );
  }

  return (
    <div className="qac-scene stage-3band">
      <div className="band-top">
        <div className="kicker">收尾</div>
        <h2 className="qac-h2 qac-h2-sm">丢多少，换多少</h2>
      </div>
      <div className="band-main viz-fill">
        <LoopArrow label="丢 1%，不是一半" sublabel="认准 Q4_K_M" />
      </div>
      <div className="band-foot">
        <span className="label-mono">真正变傻的，是为省 2G 去点 Q2</span>
      </div>
    </div>
  );
}
