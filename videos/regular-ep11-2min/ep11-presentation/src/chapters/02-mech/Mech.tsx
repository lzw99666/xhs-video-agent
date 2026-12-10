import { BarChart, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/**
 * 02 · 机制（2 步）
 * step 0 = 下一个词的概率表（四根条）
 * step 1 = 挑一个接上去、重读整句 → 一步偏，步步偏
 */
export default function Mech({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">你说：今天天气真</div>
          <h1 className="x11-h1">
            下一个词，
            <br />
            各有多大概率
          </h1>
        </div>

        <div className="band-main">
          <div className="mc-wrap">
            <div className="mc-chart">
              <BarChart
                activeIndex={0}
                bars={[
                  { label: "好", value: 60 },
                  { label: "不错", value: 18 },
                  { label: "热", value: 10 },
                  { label: "其他", value: 12 },
                ]}
              />
            </div>
            <div className="mc-legend">
              <span className="x11-chip">词表 5 万+</span>
              <span className="x11-chip on">只画前四名</span>
              <span className="x11-chip">其余全加起来 12%</span>
            </div>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>它给每个词打分，再归一成概率（数字 = %）</span>
          <span className="x11-src">S3 / S4 机制口径</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x11-scene stage-3band">
      <div className="band-top">
        <div className="x11-kick">挑一个 · 接上去 · 重读整句</div>
        <h1 className="x11-h1">
          一步偏，<em>步步偏</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="mc-two">
          <div className="mc-rail">
            <TimelineRail
              activeIndex={3}
              ticks={["今天", "天气", "真", "好", "，", "…"]}
            />
          </div>
          <div className="mc-branch">
            <svg viewBox="0 0 900 520" style={{ width: "100%", height: "100%" }}>
              <rect
                x="300"
                y="8"
                width="300"
                height="88"
                rx="24"
                style={{ fill: "var(--surface-2)", stroke: "var(--rule)", strokeWidth: 2 }}
              />
              <text
                x="450"
                y="62"
                fontSize="34"
                textAnchor="middle"
                style={{ fontFamily: "var(--font-display-cn)", fill: "var(--text)" }}
              >
                今天天气真
              </text>

              {[
                { x: 150, word: "好", tail: "今天天气真好", on: true },
                { x: 450, word: "不错", tail: "今天天气不错", on: false },
                { x: 750, word: "热", tail: "今天天气真热", on: false },
              ].map((b, i) => (
                <g key={b.word}>
                  <path
                    className="viz-draw"
                    d={`M450 96 C450 150 ${b.x} 150 ${b.x} 208`}
                    style={{
                      fill: "none",
                      stroke: b.on ? "var(--accent)" : "var(--rule)",
                      strokeWidth: b.on ? 4 : 3,
                    }}
                  />
                  <rect
                    x={b.x - 90}
                    y="208"
                    width="180"
                    height="88"
                    rx="22"
                    style={
                      b.on
                        ? { fill: "var(--accent-soft)", stroke: "var(--accent)", strokeWidth: 4 }
                        : { fill: "var(--surface-2)", stroke: "var(--rule)", strokeWidth: 2 }
                    }
                  />
                  <text
                    x={b.x}
                    y="264"
                    fontSize="38"
                    textAnchor="middle"
                    style={{
                      fontFamily: "var(--font-display-cn)",
                      fontWeight: 700,
                      fill: b.on ? "var(--text)" : "var(--text-mute)",
                    }}
                  >
                    {b.word}
                  </text>
                  <text
                    x={b.x}
                    y="350"
                    fontSize="26"
                    textAnchor="middle"
                    style={{ fontFamily: "var(--font-body)", fill: "var(--text-faint)" }}
                  >
                    {b.tail}
                  </text>
                  {i === 0 ? (
                    <text
                      x={b.x}
                      y="398"
                      fontSize="24"
                      textAnchor="middle"
                      style={{ fontFamily: "var(--font-mono)", fill: "var(--accent)" }}
                    >
                      后面的词全跟着变
                    </text>
                  ) : null}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="band-foot x11-foot">
        <span>第一个岔口偏一点，后面越走越远</span>
        <span className="x11-src">S3 累积效应</span>
      </div>
    </div>
  );
}
