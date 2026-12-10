import { ChatBubbles } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./hook.css";

/** 一张 PDF 被裁成四条：示意"没有页眉的纸条"，不是任何真实界面 */
function PaperCut() {
  return (
    <svg className="viz hk-cut" viewBox="0 0 760 760" preserveAspectRatio="xMidYMid meet">
      {/* 原文档 */}
      <g className="viz-dim">
        <rect x="196" y="34" width="368" height="470" rx="14" fill="var(--surface-2)" stroke="var(--rule)" strokeWidth="3" />
        <text x="380" y="86" textAnchor="middle" fontSize="30" fill="var(--text-mute)" fontFamily="var(--font-mono)">
          PDF · 30 页
        </text>
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x="232" y={112 + i * 44} width={i % 3 === 0 ? 220 : 296} height="12" rx="6" fill="var(--text-faint)" opacity="0.6" />
        ))}
      </g>

      {/* 裁切线 */}
      <g className="viz-draw hk-cutter">
        <path d="M150 250 H620" stroke="var(--accent)" strokeWidth="5" strokeDasharray="16 12" />
        <path d="M150 380 H620" stroke="var(--accent)" strokeWidth="5" strokeDasharray="16 12" />
        <path d="M150 510 H620" stroke="var(--accent)" strokeWidth="5" strokeDasharray="16 12" />
        <text x="646" y="256" fontSize="26" fill="var(--accent)" fontWeight="700">
          切
        </text>
      </g>

      {/* 四条纸条：顶部留白 = 不知道自己属于哪一节 */}
      <g className="viz-rise">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={188 + i * 96} y="596" width="86" height="126" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3" />
            <rect x={188 + i * 96} y="596" width="86" height="20" rx="8" fill="none" stroke="var(--text-faint)" strokeWidth="2" strokeDasharray="6 6" />
            {[0, 1, 2].map((j) => (
              <rect key={j} x={200 + i * 96} y={636 + j * 26} width={j === 2 ? 40 : 62} height="8" rx="4" fill="var(--text-mute)" opacity="0.7" />
            ))}
          </g>
        ))}
        <text x="380" y="754" textAnchor="middle" fontSize="26" fill="var(--text-mute)">
          每块四百字，页眉没了
        </text>
      </g>
    </svg>
  );
}

export default function Hook({ step }: ChapterStepProps) {
  if (step !== 0) return null;
  return (
    <div className="hk stage-3band">
      <div className="band-top hk-top">
        <div className="hk-kick">PDF · 三十页 · 知识库</div>
        <h1 className="hk-h1">
          PDF 一切 400 字
          <br />
          它就<em>答非所问</em>
        </h1>
      </div>

      <div className="band-main hk-main">
        <div className="hk-paper">
          <PaperCut />
        </div>
        <div className="hk-bubbles">
          <ChatBubbles
          messages={[
            { role: "user", text: "退款条款在第几条？" },
            { role: "ai", text: "建议联系客服。" },
          ]}
            activeIndex={1}
          />
        </div>
      </div>

      <div className="band-foot hk-foot">
        <span>进门先被切成四百字一块 · 每块都不知道自己在哪一节</span>
        <span className="hk-src">2026-12-01</span>
      </div>
    </div>
  );
}
