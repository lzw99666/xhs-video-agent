import { DocStack, LoopArrow, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/** 长文位置图（结尾回收用·三档）：中间那档压亮，表示"最容易丢" */
function PositionMap3({ active }: { active: number }) {
  const bands = [
    { label: "开头", sub: "说一次" },
    { label: "中间", sub: "最容易丢" },
    { label: "结尾", sub: "再说一次" },
  ];
  const W = 620;
  const H = 1000;
  const padX = 46;
  const padY = 34;
  const gap = 16;
  const bh = (H - padY * 2 - gap * (bands.length - 1)) / bands.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className="viz">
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
          <g key={i} opacity={on ? 1 : 0.6}>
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
              x={padX + 32}
              y={y + bh * 0.46}
              fontSize={42}
              style={{
                fontFamily: "var(--font-display-cn)",
                fontWeight: 800,
                fill: on ? "var(--accent)" : "var(--text-mute)",
              }}
            >
              {b.label}
            </text>
            <text
              x={padX + 32}
              y={y + bh * 0.46 + 48}
              fontSize={28}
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

/** 05 · 结尾：别问多大，问看哪一段（4 步） */
export default function Ending({ step }: ChapterStepProps) {
  return (
    <div className="x10-scene stage-3band">
      <div className="band-top x10-top">
        <div className="x10-kick">怎么做 · 05</div>
        <h2 className="x10-h">
          {step === 0 ? (
            <>所以别只问窗口多大</>
          ) : step === 1 ? (
            <>第一步 · 先<em>筛</em></>
          ) : step === 2 ? (
            <>第二步 · 放<em>两头</em></>
          ) : (
            <>回到开头那份报告</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <LoopArrow label="别问多大" sublabel="问你要它看哪一段" />
        ) : step === 1 ? (
          <Magnifier label="只贴相关的那几页" />
        ) : step === 2 ? (
          <PositionMap3 active={1} />
        ) : (
          <DocStack label="三百页 → 先挑三页" />
        )}
      </div>

      <div className="band-foot x10-foot">
        <span>
          {step === 0
            ? "决定答案的，是你喂进去的那一段"
            : step === 1
              ? "别整本丢进去"
              : step === 2
                ? "两头稳，中间最容易丢"
                : "比整本塞进去强"}
        </span>
        <span className="x10-src">本片建议 · 依据 S1~S3</span>
      </div>
    </div>
  );
}
