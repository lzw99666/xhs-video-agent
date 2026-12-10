import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./grid.css";

/** 文字被 32px 网格采样：左边整段文字 + 网格，右边把「一格」放大看清 */
function Mosaic() {
  const cell = 44;
  const cols = 12;
  const rows = 6;
  const x0 = 30;
  const y0 = 90;
  return (
    <svg className="viz gr-mosaic" viewBox="0 0 900 560" preserveAspectRatio="xMidYMid meet">
      {/* 原文 */}
      <text x={x0 + 6} y={y0 + 62} fontSize="54" fontWeight="800" fill="var(--text)" fontFamily="var(--font-body)">
        找不到模块
      </text>
      <text x={x0 + 6} y={y0 + 118} fontSize="34" fill="var(--text-2)" fontFamily="var(--font-mono)">
        Cannot find module
      </text>
      <text x={x0 + 6} y={y0 + 176} fontSize="34" fill="var(--text-2)" fontFamily="var(--font-mono)">
        react / index.ts
      </text>

      {/* 网格 */}
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <line key={`v${i}`} x1={x0 + i * cell} y1={y0} x2={x0 + i * cell} y2={y0 + rows * cell} stroke="var(--accent)" strokeWidth="2" opacity="0.55" />
      ))}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <line key={`h${i}`} x1={x0} y1={y0 + i * cell} x2={x0 + cols * cell} y2={y0 + i * cell} stroke="var(--accent)" strokeWidth="2" opacity="0.55" />
      ))}

      {/* 选中一格 → 引出放大框 */}
      <g className="viz-on">
        <rect x={x0 + 2 * cell} y={y0 + cell} width={cell} height={cell} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="4" />
        <path d={`M${x0 + 3 * cell} ${y0 + 1.5 * cell} L640 300`} stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="8 6" fill="none" />
        <rect x="650" y="180" width="220" height="220" rx="16" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="5" />
        {/* 一格里的「一块颜色」 */}
        <path d="M690 330 q30 -80 70 -46 t70 30" fill="none" stroke="var(--text-mute)" strokeWidth="22" opacity="0.55" strokeLinecap="round" />
        <circle cx="730" cy="250" r="16" fill="var(--text-faint)" opacity="0.8" />
        <text x="760" y="446" textAnchor="middle" fontSize="30" fill="var(--text)" fontWeight="700">
          一格 = 一个 token
        </text>
        <text x="760" y="482" textAnchor="middle" fontSize="24" fill="var(--text-mute)">
          只剩一块颜色、一点轮廓
        </text>
      </g>
    </svg>
  );
}

export default function Grid({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gr stage-3band">
        <div className="band-top gr-top">
          <div className="gr-kick">折算成同一把尺子</div>
          <h2 className="gr-h2">
            一格都在 <em>27–39 像素</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <BarChart
              bars={[
                { label: "GPT", value: 39 },
                { label: "Claude", value: 27 },
                { label: "千问", value: 32 },
              ]}
              activeIndex={2}
            />
          </div>
        </div>

        <div className="band-foot gr-foot">
          <span>一个 token 的边长（像素）：512² ÷ 170 / 750 / 32²</span>
          <span className="gr-src">按各家公式折算</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gr stage-3band">
      <div className="band-top gr-top">
        <div className="gr-kick">所以它怎么"看"</div>
        <h2 className="gr-h2">
          先盖一层<em>网格</em>，像马赛克
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <Mosaic />
        </div>
      </div>

      <div className="band-foot gr-foot">
        <span>模型里那层专门看图的网络，就是按这个粒度设计的</span>
        <span className="gr-src">示意 · 非真实模型输出</span>
      </div>
    </div>
  );
}
