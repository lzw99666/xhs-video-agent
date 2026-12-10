import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./hook.css";

/** 整屏 → 裁出的一块（示意，不是任何真实界面） */
function CropDemo() {
  const rows = Array.from({ length: 11 });
  return (
    <svg className="viz hk-vf" viewBox="0 0 900 700" preserveAspectRatio="xMidYMid meet">
      {/* 左：整屏，暗 */}
      <g className="viz-dim">
        <rect x="30" y="40" width="380" height="540" rx="16" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="3" />
        {rows.map((_, i) => (
          <rect key={i} x="62" y={78 + i * 46} width={i % 3 === 0 ? 250 : 316} height="14" rx="7" fill="var(--text-faint)" opacity="0.55" />
        ))}
        <rect x="126" y="262" width="168" height="98" rx="8" fill="none" stroke="var(--accent)" strokeWidth="4" strokeDasharray="12 9" />
        <text x="220" y="628" textAnchor="middle" fontSize="30" fill="var(--text-mute)">
          整屏 3840 × 2160
        </text>
      </g>

      {/* 箭头 */}
      <g className="viz-on">
        <path d="M420 300 H500" stroke="var(--accent)" strokeWidth="6" />
        <path d="M500 300 l-18 -14 v28 z" fill="var(--accent)" />
        <text x="460" y="268" textAnchor="middle" fontSize="30" fill="var(--accent)" fontWeight="700">
          裁
        </text>
      </g>

      {/* 右：裁出的那块，亮 */}
      <g className="viz-on">
        <rect x="530" y="150" width="350" height="300" rx="16" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="6" />
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x="562" y={190 + i * 48} width={i === 1 ? 270 : 200} height="18" rx="9" fill="var(--text-2)" opacity="0.85" />
        ))}
        <text x="705" y="516" textAnchor="middle" fontSize="38" fill="var(--text)" fontWeight="700">
          只给这一块
        </text>
        <text x="705" y="562" textAnchor="middle" fontSize="30" fill="var(--text-mute)" fontFamily="var(--font-mono)">
          1200 px 以内
        </text>
      </g>
    </svg>
  );
}

export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="hk stage-3band">
        <div className="band-top hk-top">
          <div className="hk-kick">同一张图 · 1000 × 1000</div>
          <h1 className="hk-h1">
            三家 AI，<em>三笔账</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <BarChart
              bars={[
                { label: "GPT", value: 765 },
                { label: "Claude", value: 1334 },
                { label: "千问", value: 963 },
              ]}
              activeIndex={-1}
            />
          </div>
        </div>

        <div className="band-foot hk-foot">
          <span>token 是记账的最小单位，图也按块算</span>
          <span className="hk-src">三家官方公式各自计算 · 2026-11-13</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hk stage-3band">
      <div className="band-top hk-top">
        <div className="hk-kick">差一倍半</div>
        <h2 className="hk-h2">
          不是算错，是<em>切法</em>不同
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <CropDemo />
        </div>
      </div>

      <div className="band-foot hk-foot">
        <span>它能不能看清你截图里那行报错、表格里那个小数点</span>
        <span className="hk-src">裁剪示意 · 非真实界面</span>
      </div>
    </div>
  );
}
