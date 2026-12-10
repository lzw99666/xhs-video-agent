import { BarChart, Magnifier, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Mechanism.css";

const CHUNKS = ["st", "raw", "berry"];

export default function MechanismChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="mc scene stage-3band">
        <div className="band-top mc-top">
          <div className="kicker">切法</div>
          <h2 className="mc-h2">
            strawberry <span className="mc-arrow">→</span> <span className="mc-em">三块</span>
          </h2>
        </div>

        <div className="band-main">
          <div className="mc-split">
            <figure className="mc-clip">
              <img src="/assets/kp-fig-only.png" alt="科普中国分词示意图：strawberry 被切分为 st / raw / berry 三块" />
              <figcaption className="label-mono">科普中国 · 2026-11-13 · 图 1 分词器工作原理示意图</figcaption>
            </figure>
            <div className="mc-chunks">
              {CHUNKS.map((c, i) => (
                <span className="mc-chunk" style={{ animationDelay: `${300 + i * 240}ms` }} key={c}>
                  {c}
                </span>
              ))}
              <span className="mc-chunk-note">3 块 · 不是 10 块</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">以 GPT-4o 为例，strawberry 在进入模型前就被切成 st、raw、berry</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="mc scene stage-3band">
        <div className="band-top mc-top">
          <div className="kicker">编号</div>
          <h2 className="mc-h2">
            每块换成一个<span className="mc-em">数字</span>
          </h2>
        </div>

        <div className="band-main">
          <div className="mc-term">
            <Terminal
              className="mc-terminal"
              title="tiktoken 0.14.0 · o200k_base"
              lines={["strawberry → ['st','raw','berry']", "ids → [302, 1618, 19772]", "问句长度 → 7 tokens"]}
            />
            <div className="mc-terms">
              <div className="mc-termcard">
                <span className="mc-termcard-k label-mono">分词器</span>
                <span className="mc-termcard-v">把文字切成块的工序</span>
              </div>
              <div className="mc-termcard mc-termcard--on">
                <span className="mc-termcard-k label-mono">token · 词元</span>
                <span className="mc-termcard-v">切出来的那一块</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">本机 tiktoken 0.14.0 实跑 · 2026-12-06（可复现，非示意图）</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="mc scene stage-3band">
        <div className="band-top mc-top">
          <div className="kicker">代价</div>
          <h2 className="mc-h2">
            为什么不<span className="mc-em">一个字母一块</span>？
          </h2>
        </div>

        <div className="band-main">
          <div className="mc-cost">
            <BarChart
              className="mc-bars"
              activeIndex={0}
              bars={[
                { label: "字母切", value: 10 },
                { label: "现在切", value: 3 },
              ]}
            />
            <div className="mc-costcards">
              <div className="mc-costcard">
                <span className="mc-costcard-k">字母没有意思</span>
                <span className="mc-costcard-d">只代表拼写，不携带语义</span>
              </div>
              <div className="mc-costcard mc-costcard--on">
                <span className="mc-costcard-k">块多了又慢又贵</span>
                <span className="mc-costcard-d">输入变长，算得也更慢</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">块数 10 / 3 为本机实测；成本未量化，只说方向</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mc scene stage-3band">
      <div className="band-top mc-top">
        <div className="kicker">它拿到手的东西</div>
        <h2 className="mc-h2">
          三个编号，<span className="mc-em">不是十个字母</span>
        </h2>
      </div>

      <div className="band-main">
        <div className="mc-boxes">
          <div className="mc-boxrow">
            {["302", "1618", "19772"].map((id, i) => (
              <div className="mc-box" style={{ animationDelay: `${240 + i * 200}ms` }} key={id}>
                <span className="mc-box-lid" />
                <span className="mc-box-id">{id}</span>
                <span className="mc-box-hidden">st · raw · berry</span>
              </div>
            ))}
          </div>
          <div className="mc-boxnote">
            <Magnifier className="mc-mag" label="编号" />
            <span className="mc-boxnote-t">看得到编号，看不到箱内</span>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">示意图 · 让它数 r，等于隔着封好的箱子数螺丝</span>
      </div>
    </div>
  );
}
