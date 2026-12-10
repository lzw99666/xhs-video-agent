import { CardGrid, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d07.css";

/**
 * 01 · 现象：同一张卡，两种结果（2 步）
 * step 0 = 首帧 = 封面：8G 显卡装 7B，第一步就爆显存
 * step 1 = 缺口：显存是三个抽屉，你只算了一个
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div className="d07-kick">本地跑 AI · 第一步</div>
        </div>

        <div className="band-main">
          <div className="d07-col" style={{ justifyContent: "center" }}>
            <h1 className="d07-h1">
              8G 显卡
              <br />
              能跑多大的 <em>AI</em>
            </h1>
            <div className="viz-fill" style={{ height: "46%", flex: "none" }}>
              <Terminal
                title="terminal"
                lines={[
                  "ollama run llama3",
                  "CUDA out of memory",
                  "需要 14.0 GiB · 可用 8.0 GiB",
                ]}
              />
            </div>
            <div>
              <div className="d07-mem">
                <div className="d07-mem-fill over" style={{ width: "100%" }} />
                <div className="d07-mem-text">
                  <span>8 GB 显存</span>
                  <span>已满 · 装不下</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>教程都写「7B 起步」，你照着装，第一步就停在这</span>
          <span className="d07-src">示意</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d07-scene stage-3band">
      <div className="band-top">
        <div>
          <div className="d07-kick">差的不是显卡</div>
          <h1 className="d07-h1">
            是账<em>没算完</em>
          </h1>
        </div>
      </div>

      <div className="band-main">
        <div className="viz-fill" style={{ height: "96%", width: "86%", margin: "0 auto" }}>
          <CardGrid
            items={["① 权重：模型本身", "② 压缩方式：几位精度", "③ 缓存：会自己长大"]}
            cols={1}
            activeIndex={0}
          />
        </div>
      </div>

      <div className="band-foot d07-foot">
        <span>显存是一张桌子，三个抽屉都在吃地方</span>
        <span className="d07-src">全片主线</span>
      </div>
    </div>
  );
}
