import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./hook.css";

/**
 * 01 · 三张单子，三个数（2 步）
 * step 0 = 首帧 = 封面：三张同税率报价单，三个不同结果
 * step 1 = 不是偶发：只换数字，准确率最高掉 65%
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="h9 stage-3band">
        <div className="band-top h9-top">
          <div className="h9-kick">三张报价单 · 同一套税率</div>
          <h1 className="h9-h1">
            AI 算数，
            <br />
            换个数字就<em>崩</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="h9-quotes">
            {[
              { n: "1,272", bad: false },
              { n: "1,318", bad: false },
              { n: "1,334", bad: true },
            ].map((q, i) => (
              <div key={i} className={`h9-q${q.bad ? " is-bad" : ""}`}>
                <div className="h9-q-h">报价单 {i + 1}</div>
                <div className="h9-q-line">单价 400 × 3 件<br />税率 6%</div>
                <div className="h9-q-num hero-num">¥{q.n}</div>
                <div className="h9-q-tag">{q.bad ? "第三个答案" : "含税总价"}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="band-foot h9-foot">
          <span>同一套税率 · 三个数 · 你抄哪个</span>
          <span className="h9-src">构造示例，非实测</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h9 stage-3band">
      <div className="band-top h9-top">
        <div className="h9-kick">不是偶发</div>
        <h2 className="h9-h2">
          掉分的，是<em>最普通的题</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <BarChart
            bars={[
              { label: "原来的题", value: 100 },
              { label: "只换数字", value: 35 },
            ]}
            activeIndex={1}
          />
          <div className="h9-drop">
            <span className="hero-num">−65%</span>
            <small>最高</small>
          </div>
        </div>
      </div>

      <div className="band-foot h9-foot">
        <span>题目结构不动，只把数字换掉</span>
        <span className="h9-src">arXiv:2410.05229 · GSM-Symbolic</span>
      </div>
    </div>
  );
}
