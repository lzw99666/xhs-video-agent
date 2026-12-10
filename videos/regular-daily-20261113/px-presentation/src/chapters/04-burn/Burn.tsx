import { ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./burn.css";

/** 1080 宽的整屏 = 34 格；每格塞 2.4 个字符；12 号字只有半格高 */
function CellBand() {
  const cell = 24;
  const n = 34;
  const x0 = (900 - n * cell) / 2;
  const y0 = 70;
  const h = 210;
  return (
    <svg className="viz bn-band" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: n }).map((_, i) => {
        const x = x0 + i * cell;
        const glyphs = i % 5 < 2 ? 3 : i % 5 < 4 ? 2 : 2;
        return (
          <g key={i}>
            <rect
              className="viz-pop"
              x={x}
              y={y0}
              width={cell - 2}
              height={h}
              rx="3"
              fill={i % 2 === 0 ? "var(--surface-3)" : "var(--accent-soft)"}
              stroke="var(--rule)"
              strokeWidth="1"
              style={{ animationDelay: `${i * 10}ms` }}
            />
            {Array.from({ length: glyphs }).map((_, k) => (
              <rect
                key={k}
                x={x + 4}
                y={y0 + 26 + k * 62}
                width={cell - 10}
                height={46}
                rx="4"
                fill="var(--text-mute)"
                opacity={k === glyphs - 1 && glyphs === 3 ? 0.35 : 0.75}
              />
            ))}
          </g>
        );
      })}

      <text x={x0} y={y0 - 18} fontSize="26" fill="var(--text-mute)" fontFamily="var(--font-mono)">
        0
      </text>
      <text x={x0 + n * cell} y={y0 - 18} textAnchor="end" fontSize="26" fill="var(--text-mute)" fontFamily="var(--font-mono)">
        1080 px
      </text>
      <text x="450" y={y0 + h + 56} textAnchor="middle" fontSize="38" fontWeight="700" fill="var(--text)">
        34 格 · 每格要塞 2.4 个字符
      </text>

      <g className="viz-on">
        <rect x="300" y={y0 + h + 96} width="46" height="46" rx="4" fill="none" stroke="var(--accent)" strokeWidth="3" />
        <text x="356" y={y0 + h + 130} fontSize="26" fill="var(--text-2)">
          一格 32 像素
        </text>
        <rect x="540" y={y0 + h + 118} width="24" height="24" rx="3" fill="var(--accent)" />
        <text x="576" y={y0 + h + 140} fontSize="26" fill="var(--text-2)">
          12 号字只有半格
        </text>
      </g>
    </svg>
  );
}

export default function Burn({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="bn stage-3band">
        <div className="band-top bn-top">
          <div className="bn-kick">后果 ①</div>
          <h2 className="bn-h2">
            截图里的字，它<em>读不出来</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <CellBand />
          </div>
        </div>

        <div className="band-foot bn-foot">
          <span>1080 ÷ 32 = 34 格 · 80 个字符 ÷ 34 ≈ 2.4</span>
          <span className="bn-src">按 32 像素一格推算</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="bn stage-3band">
        <div className="band-top bn-top">
          <div className="bn-kick">后果 ②</div>
          <h2 className="bn-h2">
            4K 传进去，只剩<em>七分之一</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill bn-area">
            <svg className="viz bn-rects" viewBox="0 0 900 480" preserveAspectRatio="xMidYMid meet">
              <rect x="40" y="40" width="380" height="380" rx="14" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="3" />
              <text x="230" y="215" textAnchor="middle" fontSize="46" fontWeight="800" fill="var(--text)">
                8,294,400
              </text>
              <text x="230" y="262" textAnchor="middle" fontSize="26" fill="var(--text-mute)">
                3840 × 2160
              </text>

              <g className="viz-on">
                <rect className="viz-pop" x="540" y="230" width="140" height="140" rx="10" fill="var(--accent)" opacity="0.9" />
                <text x="610" y="215" textAnchor="middle" fontSize="34" fontWeight="800" fill="var(--accent)" fontFamily="var(--font-mono)">
                  ÷ 7
                </text>
                <text x="610" y="400" textAnchor="middle" fontSize="30" fill="var(--text-2)">
                  1,176,000
                </text>
                <text x="610" y="440" textAnchor="middle" fontSize="24" fill="var(--text-mute)">
                  缩完再算 token
                </text>
              </g>
            </svg>
          </div>
        </div>

        <div className="band-foot bn-foot">
          <span>Claude 最长边超 1568 就先缩</span>
          <span className="bn-src">Anthropic Vision 文档</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bn stage-3band">
      <div className="band-top bn-top">
        <div className="bn-kick">三家都一样</div>
        <h2 className="bn-h2">
          只是门槛<em>不同</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <ListStack
            items={[
              { label: "GPT · 缩进 2048 方框", value: "短边 768" },
              { label: "Claude · 最长边", value: "1568" },
              { label: "千问 · 按最大像素缩", value: "max_pixels" },
            ]}
            activeIndex={2}
          />
        </div>
      </div>

      <div className="band-foot bn-foot">
        <span>原图 → 缩放 → 切块 → token</span>
        <span className="bn-src">三家官方文档 · 2026-11-13</span>
      </div>
    </div>
  );
}
