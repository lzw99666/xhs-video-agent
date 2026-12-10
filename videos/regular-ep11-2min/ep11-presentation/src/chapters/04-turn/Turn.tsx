import { CardGrid, PipelineFlow, TimelineRail, BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/**
 * 04 · 反转（4 步）
 * step 0 = 温度拧到零，三张一模一样的卡（"总该稳了吧"）
 * step 1 = 不稳：请求被拼成一批，加法顺序变了
 * step 2 = 末位小数翻盘：0.5001 vs 0.4991
 * step 3 = 一千次跑出八十个答案，第 103 个词分叉
 */
export default function Turn({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">把温度拧到零</div>
          <h1 className="x11-h1">
            总该<em>一模一样</em>了吧
          </h1>
        </div>

        <div className="band-main">
          <div className="tn-wrap">
            <div className="tn-cards">
              <CardGrid
                cols={1}
                activeIndex={2}
                items={["永远选分最高的词", "永远选分最高的词", "永远选分最高的词"]}
              />
            </div>
            <div className="tn-note">三次应该完全一样 · 这套做法叫贪心解码</div>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>按 S1 的说法：要可重复，就用温度零</span>
          <span className="x11-src">S1 OpenAI 帮助中心</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">可是</div>
          <h1 className="x11-h1">
            它<em>不稳</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="tn-pipe">
            <PipelineFlow
              activeIndex={3}
              steps={["你的请求", "+ 别人的请求", "拼成一批", "一起算"]}
            />
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>这一批里多一个人，加法就被拆开重排</span>
          <span className="x11-src">S3 批不变性</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">末位差那么一点</div>
          <h1 className="x11-h1">
            就<em>翻盘</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="tn-wrap">
            <div className="tn-chart">
              <BarChart
                activeIndex={1}
                bars={[
                  { label: "好", value: 0.5001 },
                  { label: "不错", value: 0.4991 },
                ]}
              />
              <div className="tn-pointer" style={{ left: "58%" }} />
            </div>
            <div className="tn-note">差 0.0010 —— 本该选“好”，一下滑到“不错”</div>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>从这个字起，后面每个字都跟着偏</span>
          <span className="x11-src">S3 / S4</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x11-scene stage-3band">
      <div className="band-top">
        <div className="x11-kick">有人跑了一千次</div>
        <h1 className="x11-h1">
          收到<em>八十个</em>答案
        </h1>
      </div>

      <div className="band-main">
        <div className="tn-half">
          <div className="tn-rail">
            <TimelineRail
              activeIndex={3}
              ticks={["同一句", "前 50 词", "前 102 词", "第 103 词", "之后"]}
            />
          </div>
          <div className="tn-fork">
            <svg viewBox="0 0 900 420" style={{ width: "100%", height: "100%" }}>
              <rect
                x="20"
                y="150"
                width="300"
                height="120"
                rx="24"
                style={{ fill: "var(--surface-2)", stroke: "var(--rule)", strokeWidth: 2 }}
              />
              <text
                x="170"
                y="200"
                fontSize="28"
                textAnchor="middle"
                style={{ fontFamily: "var(--font-mono)", fill: "var(--text-faint)" }}
              >
                前 102 个词
              </text>
              <text
                x="170"
                y="244"
                fontSize="34"
                textAnchor="middle"
                style={{ fontFamily: "var(--font-display-cn)", fill: "var(--text)" }}
              >
                完全一样
              </text>

              <path
                className="viz-draw"
                d="M320 210 C420 210 420 96 520 96"
                style={{ fill: "none", stroke: "var(--accent)", strokeWidth: 4 }}
              />
              <path
                className="viz-draw"
                d="M320 210 C420 210 420 324 520 324"
                style={{ fill: "none", stroke: "var(--accent)", strokeWidth: 4 }}
              />

              <circle cx="322" cy="210" r="11" style={{ fill: "var(--accent)" }} />

              <text
                x="536"
                y="88"
                fontSize="30"
                style={{ fontFamily: "var(--font-display-cn)", fill: "var(--text-2)" }}
              >
                答案 A
              </text>
              <text
                x="536"
                y="126"
                fontSize="24"
                style={{ fontFamily: "var(--font-mono)", fill: "var(--text-faint)" }}
              >
                第 103 个词起不同
              </text>
              <text
                x="536"
                y="336"
                fontSize="30"
                style={{ fontFamily: "var(--font-display-cn)", fill: "var(--text-2)" }}
              >
                答案 B
              </text>
              <text
                x="536"
                y="374"
                fontSize="24"
                style={{ fontFamily: "var(--font-mono)", fill: "var(--text-faint)" }}
              >
                从此走向另一条路
              </text>

              <text
                x="880"
                y="120"
                fontSize="76"
                textAnchor="end"
                style={{
                  fontFamily: "var(--font-display-en)",
                  fontWeight: 900,
                  fill: "var(--accent)",
                }}
              >
                80
              </text>
              <text
                x="880"
                y="150"
                fontSize="24"
                textAnchor="end"
                style={{ fontFamily: "var(--font-mono)", fill: "var(--text-faint)" }}
              >
                / 1000 次
              </text>
            </svg>
          </div>
        </div>
      </div>

      <div className="band-foot x11-foot">
        <span>温度零 · 同一个问题 · 一千次</span>
        <span className="x11-src">S3 实验（Qwen3-235B）</span>
      </div>
    </div>
  );
}
