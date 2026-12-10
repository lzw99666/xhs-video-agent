import { BarChart, LoopArrow, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import kvShot from "../../assets/kv-calculator.png";
import "../d07.css";

/**
 * 04 · 抽屉三：KV 缓存（4 步）
 * step 0 = 它会自己长大
 * step 1 = 每个字的中间结果都存下来
 * step 2 = 真实计算器：128 KiB / 1 GiB（S2 截图）
 * step 3 = 8K 一个 G，32K 四个 G → 第三段对话才崩
 */
export default function Kv({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div>
            <div className="d07-kick">第二个抽屉 · 会自己长大</div>
            <h1 className="d07-h1">
              KV <em>缓存</em>
            </h1>
          </div>
        </div>

        <div className="band-main">
          <div className="d07-col" style={{ justifyContent: "center" }}>
            <div className="viz-fill" style={{ height: "58%", flex: "none" }}>
              <TimelineRail
                ticks={["第 1 轮", "第 3 轮", "第 10 轮", "第 30 轮"]}
                activeIndex={3}
              />
            </div>
            <div className="d07-mem-cap" style={{ textAlign: "center" }}>
              聊得越久，这一格越长
            </div>
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>你还没喂它东西，它也会长 —— 只要你开始聊</span>
          <span className="d07-src">S2 / S3</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div>
            <div className="d07-kick">为什么会有这东西</div>
            <h1 className="d07-h1">
              读一个字，<em>存一份</em>
            </h1>
          </div>
        </div>

        <div className="band-main">
          <div className="viz-fill" style={{ height: "94%", width: "78%", margin: "0 auto" }}>
            <LoopArrow label="存 K / V" sublabel="下次直接用，不重读前文" />
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>不存的话，每答一个字都要把前文重读一遍</span>
          <span className="d07-src">S2 / S3</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="d07-scene stage-3band">
        <div className="band-top">
          <div>
            <div className="d07-kick">Llama 3 8B · 32 层 · 8 KV 头 · 128 维</div>
            <h1 className="d07-h1">
              一个字 <em>128 K</em>
            </h1>
          </div>
        </div>

        <div className="band-main">
          <div
            className="d07-shot d07-shot-kv"
            style={{ width: "100%", height: "100%", backgroundImage: `url(${kvShot})` }}
          >
            <span className="d07-shot-tag">计算器实测 · 2026-11-07 自截</span>
          </div>
        </div>

        <div className="band-foot d07-foot">
          <span>128.0 KiB / token · 8 192 上下文 = 1.00 GiB（S2）</span>
          <span className="d07-src">S2</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d07-scene stage-3band">
      <div className="band-top">
        <div>
          <div className="d07-kick">所以你会在这里翻车</div>
          <h1 className="d07-h1">
            8K 一个 G，32K <em>四个 G</em>
          </h1>
        </div>
      </div>

      <div className="band-main">
        <div className="d07-col" style={{ justifyContent: "center" }}>
          <div className="viz-fill" style={{ height: "62%", flex: "none" }}>
            <BarChart
              bars={[
                { label: "8K 上下文", value: 1 },
                { label: "32K 上下文", value: 4 },
              ]}
              activeIndex={1}
            />
          </div>
          <div className="d07-mem-cap" style={{ textAlign: "center" }}>
            加载成功 · 第三段对话才崩
          </div>
        </div>
      </div>

      <div className="band-foot d07-foot">
        <span>这是本地部署最常见的翻车：不是装不上，是用着用着炸</span>
        <span className="d07-src">S2 / S3</span>
      </div>
    </div>
  );
}
