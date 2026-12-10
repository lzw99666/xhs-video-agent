import { PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./fix.css";

/** 四张纸条各贴一张便签：示意"补一行标题"，不是真实界面 */
function StickyStrips() {
  return (
    <svg className="viz fx-strips" viewBox="0 0 760 700" preserveAspectRatio="xMidYMid meet">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={i === 1 ? "viz-on" : "viz-dim"}>
          <rect x={44 + i * 178} y="70" width="150" height="470" rx="10" fill="var(--surface)" stroke="var(--rule)" strokeWidth="3" />
          {[0, 1, 2, 3, 4].map((j) => (
            <rect key={j} x={62 + i * 178} y={210 + j * 56} width={j === 3 ? 70 : 114} height="10" rx="5" fill="var(--text-faint)" opacity="0.55" />
          ))}
          <rect
            x={36 + i * 178}
            y="86"
            width="166"
            height="96"
            rx="6"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeDasharray="10 7"
          />
          <text x={119 + i * 178} y="128" textAnchor="middle" fontSize="24" fill="var(--accent)" fontWeight="700">
            文档名
          </text>
          <text x={119 + i * 178} y="162" textAnchor="middle" fontSize="22" fill="var(--text-2)">
            第 {i + 2} 节
          </text>
        </g>
      ))}
      <text x="380" y="610" textAnchor="middle" fontSize="28" fill="var(--ink-2, var(--text-2))">
        补的这一行，和正文一起被向量化
      </text>
    </svg>
  );
}

export default function Fix({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="fx stage-3band">
        <div className="band-top fx-top">
          <div className="fx-kick">改不动切法 · 就补一行</div>
          <h2 className="fx-h2">
            多给块一个<em>地址</em>
          </h2>
        </div>

        <div className="band-main fx-main">
          <StickyStrips />
        </div>

        <div className="band-foot fx-foot">
          <span>文档名 + 章节名，补在两行 —— 便宜、不改切法，任何产品都能做</span>
          <span className="fx-src">示意，非真实界面</span>
        </div>
      </div>
    );
  }

  return (
    <div className="fx stage-3band">
      <div className="fx-top band-top">
        <div className="fx-kick">Anthropic 的做法</div>
        <h2 className="fx-h2">
          让模型给每块<em>写一句话</em>
        </h2>
      </div>

      <div className="band-main fx-main2">
        <PipelineFlow
          steps={["读整篇文档", "给每块写 50–100 字", "向量 + 关键词", "重排 → 20 块"]}
          activeIndex={3}
        />
      </div>

      <div className="band-foot fx-foot">
        <span>失败率 5.7% → 2.9% → 1.9% · $1.02 / 百万 token</span>
        <span className="fx-src">Anthropic · 2024-09-19</span>
      </div>
    </div>
  );
}
