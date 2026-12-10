import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/**
 * 03 · 两个旋钮（3 步）
 * step 0 = 温度低：表变尖，95% 没悬念
 * step 1 = 温度高：表被压平，同一句夸奖两种说法
 * step 2 = top-p：只留累计九成，长尾全砍
 */
export default function Knob({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">第一个旋钮</div>
          <h1 className="x11-h1">
            它叫<em>温度</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="kb-wrap">
            <div className="kb-chart">
              <BarChart
                activeIndex={0}
                bars={[
                  { label: "好", value: 95 },
                  { label: "不错", value: 3 },
                  { label: "热", value: 1 },
                  { label: "其他", value: 1 },
                ]}
              />
            </div>
            <div className="kb-scale">
              <div className="kb-line" />
              {[0, 25, 50, 75, 100].map((p) => (
                <div key={p} className="kb-tick" style={{ left: `${p}%` }} />
              ))}
              <div className="kb-tick-label" style={{ left: "0%" }}>
                低 · 尖
              </div>
              <div className="kb-tick-label" style={{ left: "100%" }}>
                高 · 平
              </div>
              <div className="kb-mark" style={{ left: "10%" }} />
              <div className="kb-mark-label" style={{ left: "10%" }}>
                温度低
              </div>
              <div className="kb-cap">低：几乎不用掷　·　高：每一次都在掷</div>
            </div>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>管的是这张表有多尖，不是它多聪明（数字 = %）</span>
          <span className="x11-src">S4 softmax 前除 logits</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">温度高</div>
          <h1 className="x11-h1">
            表被<em>压平</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="kb-wrap">
            <div className="kb-chart">
              <BarChart
                activeIndex={2}
                bars={[
                  { label: "好", value: 30 },
                  { label: "不错", value: 28 },
                  { label: "热", value: 22 },
                  { label: "其他", value: 20 },
                ]}
              />
            </div>
            <div className="kb-words">
              <div className="kb-word">
                <span className="kb-word-tag">温度低 · 它会说</span>
                <span className="kb-word-txt">真不错</span>
              </div>
              <div className="kb-word on">
                <span className="kb-word-tag">温度高 · 它会说</span>
                <span className="kb-word-txt">热得能煎蛋</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>同一句夸奖，两次两个说法</span>
          <span className="x11-src">S4 / facts §四 例子 B</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x11-scene stage-3band">
      <div className="band-top">
        <div className="x11-kick">第二个旋钮</div>
        <h1 className="x11-h1">
          只留<em>九成</em>
        </h1>
      </div>

      <div className="band-main">
        <BarChart
          activeIndex={4}
          bars={[
            { label: "好", value: 32 },
            { label: "不错", value: 24 },
            { label: "热", value: 14 },
            { label: "冷", value: 10 },
            { label: "闷", value: 8 },
            { label: "阴", value: 6 },
            { label: "燥", value: 4 },
            { label: "其他", value: 2 },
          ]}
        />
        <div className="kb-cut" style={{ left: "61%" }} />
        <div className="kb-blade" style={{ left: "61%" }}>
          <span className="kb-blade-label">累计 90%</span>
        </div>
      </div>

      <div className="band-foot x11-foot">
        <span>它叫 top-p：后面那条长尾巴整个砍掉</span>
        <span className="x11-src">S2 nucleus sampling · S4</span>
      </div>
    </div>
  );
}
