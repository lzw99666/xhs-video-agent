import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d08.css";

/**
 * 03 · 代价：越塞越少，还越贵（2 步）
 * step 0 = 上下文塞满，最早的先掉出去
 * step 1 = 按块计费，截图 vs 文字差一个量级
 */
export default function Cost({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">上下文就那么大</div>
          <h2 className="d08-h2">
            塞满，<em>最早的先掉</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill" style={{ height: "92%", width: "94%", margin: "0 auto" }}>
            <BarChart
              bars={[
                { label: "5 张截图", value: 13225 },
                { label: "一次对话上限", value: 32000 },
              ]}
              activeIndex={0}
            />
          </div>
        </div>

        <div className="band-foot d08-foot">
          <span>一万三千 token 摆上桌，文字就没地方放了</span>
          <span className="d08-src">按 32k 上下文举例</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d08-scene stage-3band">
      <div className="band-top">
        <div className="d08-kick">挤掉的不只是记性</div>
        <h2 className="d08-h2">
          还有<em>预算</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill" style={{ height: "92%", width: "94%", margin: "0 auto" }}>
          <BarChart
            bars={[
              { label: "截图发", value: 2645 },
              { label: "复制成文字", value: 240 },
            ]}
            activeIndex={0}
          />
        </div>
      </div>

      <div className="band-foot d08-foot">
        <span>按块计费，图越大账单越厚 —— 同一段内容，成本差一个量级</span>
        <span className="d08-src">估算</span>
      </div>
    </div>
  );
}
