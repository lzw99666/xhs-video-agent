import {
  BrowserWindow,
  ListStack,
  LoopArrow,
  Magnifier,
} from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/** 长文位置图：一页纸被切成 N 段，当拍点亮的那一段就是"信息放在哪" */
function PositionMap({
  bands,
  active,
}: {
  bands: { label: string; sub: string }[];
  active: number;
}) {
  const W = 620;
  const H = 1040;
  const padX = 46;
  const padY = 34;
  const gap = 14;
  const n = bands.length;
  const bh = (H - padY * 2 - gap * (n - 1)) / n;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      className="viz"
    >
      <rect
        x={16}
        y={16}
        width={W - 32}
        height={H - 32}
        rx={30}
        style={{ fill: "var(--surface-2)", stroke: "var(--rule)", strokeWidth: 3 }}
      />
      {bands.map((b, i) => {
        const y = padY + i * (bh + gap);
        const on = i === active;
        return (
          <g key={i} opacity={active < 0 || on ? 1 : 0.55}>
            <rect
              x={padX}
              y={y}
              width={W - padX * 2}
              height={bh}
              rx={22}
              style={
                on
                  ? { fill: "var(--accent-soft)", stroke: "var(--accent)", strokeWidth: 5 }
                  : { fill: "var(--surface)", stroke: "var(--rule)", strokeWidth: 2 }
              }
            />
            <text
              x={padX + 30}
              y={y + bh * 0.42}
              fontSize={38}
              style={{
                fontFamily: "var(--font-display-cn)",
                fontWeight: 800,
                fill: on ? "var(--accent)" : "var(--text-mute)",
              }}
            >
              {b.label}
            </text>
            <text
              x={padX + 30}
              y={y + bh * 0.42 + 44}
              fontSize={26}
              style={{ fontFamily: "var(--font-mono)", fill: "var(--text-mute)" }}
            >
              {b.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 03 · 主体二：装得下，也不等于用得上（5 步） */
export default function Part2({ step }: ChapterStepProps) {
  return (
    <div className="x10-scene stage-3band">
      <div className="band-top x10-top">
        <div className="x10-kick">位置 · 03</div>
        <h2 className="x10-h">
          {step === 0 ? (
            <>窗口大一点，就好了吗</>
          ) : step === 1 ? (
            <>只改位置，不改问题</>
          ) : step === 2 ? (
            <>结果是一条 <em>U 形</em></>
          ) : step === 3 ? (
            <>连长上下文模型也没躲过</>
          ) : (
            <>不是看不见</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <BrowserWindow url="arxiv.org/abs/2307.03172" highlight={0} />
        ) : step === 1 ? (
          <PositionMap
            bands={[
              { label: "开头", sub: "同一段信息" },
              { label: "四分之一", sub: "同一段信息" },
              { label: "中间", sub: "同一段信息" },
              { label: "四分之三", sub: "同一段信息" },
              { label: "结尾", sub: "同一段信息" },
            ]}
            active={-1}
          />
        ) : step === 2 ? (
          <ListStack
            items={[
              { label: "开头", value: "最准" },
              { label: "中间", value: "明显掉" },
              { label: "结尾", value: "最准" },
            ]}
            activeIndex={1}
          />
        ) : step === 3 ? (
          <LoopArrow label="长上下文模型" sublabel="也没躲过这条曲线" />
        ) : (
          <Magnifier label="看见了，却没抓住" />
        )}
      </div>

      <div className="band-foot x10-foot">
        <span>
          {step === 0
            ? "2023 · TACL《Lost in the Middle》"
            : step === 1
              ? "同一段关键信息，换五个位置"
              : step === 2
                ? "两头高，中间低"
                : step === 3
                  ? "论文摘要特别点了这一句"
                  : "本片解读：位置改变了注意力的分配"}
        </span>
        <span className="x10-src">
          {step >= 1 ? "arXiv:2307.03172" : "来源：Liu et al. 2023"}
        </span>
      </div>
    </div>
  );
}
