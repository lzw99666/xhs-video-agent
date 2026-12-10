import { BarChart, DocStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d07.css";

/**
 * 02 · 抽屉一：权重（2 步）
 * step 0 = 参数量翻译成能看见的方块
 * step 1 = 70 亿 × 2 字节 = 14 G，与 8 G 硬碰
 */
export default function Weights({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div>
            <div className="d07-kick">第一个抽屉</div>
            <h1 className="d07-h1">
              权重：<em>七十亿</em>个参数
            </h1>
          </div>
        </div>

        <div className="band-main">
          <div className="d07-split" style={{ alignItems: "center" }}>
            <div className="viz-fill" style={{ height: "98%", transform: "scale(1.18)" }}>
              <DocStack label="7B 模型" />
            </div>
            <div className="d07-col" style={{ justifyContent: "center", gap: 18 }}>
              <div className="d07-big">
                70<span className="d07-unit">亿</span>
              </div>
              <div className="d07-grid">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className={i < 26 ? "d07-cell on" : "d07-cell"} />
                ))}
              </div>
              <div className="d07-mem-cap">每个小格 = 一个参数，一个也省不掉</div>
            </div>
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>7B 说的是七十亿个参数，不是七个字</span>
          <span className="d07-src">S4</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d07-scene stage-3band">
      <div className="band-top">
        <div>
          <div className="d07-kick">十六位 · 一个参数两字节</div>
          <h1 className="d07-h1">
            70 亿 × 2 = <em>14 G</em>
          </h1>
        </div>
      </div>

      <div className="band-main">
        <div className="d07-col" style={{ justifyContent: "center" }}>
          <div className="viz-fill" style={{ height: "62%", flex: "none" }}>
            <BarChart
              bars={[
                { label: "你的卡 8G", value: 8 },
                { label: "7B 原版 14G", value: 14 },
              ]}
              activeIndex={1}
            />
          </div>
          <div className="d07-mem-cap" style={{ textAlign: "center" }}>
            第二根柱越过 8 G 的天花板 —— 不是慢，是塞不进
          </div>
        </div>
      </div>

      <div className="band-foot d07-foot">
        <span>报错写的是显存不足，不是性能不够</span>
        <span className="d07-src">S4</span>
      </div>
    </div>
  );
}
