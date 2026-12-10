import { ListStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d07.css";

/**
 * 03 · 抽屉二：量化（3 步）
 * step 0 = 16 位压成 4 位
 * step 1 = 代价：压得越狠丢得越多
 * step 2 = 算出来 4.2 G，装得进 8 G
 */
export default function Quant({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div>
            <div className="d07-kick">他做了一件事</div>
            <h1 className="d07-h1">
              十六位压成 <em>四位</em>
            </h1>
          </div>
        </div>

        <div className="band-main">
          <div className="viz-fill" style={{ height: "92%", width: "80%", margin: "0 auto" }}>
            <PipelineFlow
              steps={["16 位 · 2 字节", "压成 4 位", "0.5 字节", "同一堆参数 · 地方 ÷4"]}
              activeIndex={2}
            />
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>同一个数，用更少的位来表示</span>
          <span className="d07-src">S4</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div>
            <div className="d07-kick">代价</div>
            <h1 className="d07-h1">
              压得越狠，<em>丢得越多</em>
            </h1>
          </div>
        </div>

        <div className="band-main">
          <div className="viz-fill" style={{ height: "92%", width: "88%", margin: "0 auto" }}>
            <ListStack
              items={[
                { label: "16 位", value: "显存 ×4" },
                { label: "4 位 · 平衡点", value: "省 4 倍 · 质量略降" },
                { label: "2–3 位", value: "小模型开始胡说" },
              ]}
              activeIndex={1}
            />
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>四位是现在常用的平衡点，不是越狠越好</span>
          <span className="d07-src">S4</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d07-scene stage-3band">
      <div className="band-top">
        <div>
          <div className="d07-kick">算一遍</div>
          <h1 className="d07-h1">
            7B 四位版：<em>4.2 G</em>
          </h1>
        </div>
      </div>

      <div className="band-main">
        <div className="d07-col" style={{ justifyContent: "center", gap: 30 }}>
          <div className="d07-big">
            4.2<span className="d07-unit">GB 权重</span>
          </div>
          <div className="d07-mem" style={{ height: 130 }}>
            <div className="d07-mem-fill" style={{ width: "52%" }} />
            <div className="d07-mem-text">
              <span>8 GB 显存</span>
              <span>权重 4.2 · 余 3.8</span>
            </div>
          </div>
          <div className="d07-mem-cap">7 × 0.6 ≈ 4.2 —— 装得下，只是第一步</div>
        </div>
      </div>

      <div className="band-foot d07-foot">
        <span>八 G 的卡装完，还剩三个多 G 留给上下文和开销</span>
        <span className="d07-src">S4</span>
      </div>
    </div>
  );
}
