import { CardGrid, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Mechanism.css";

export default function MechanismChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="mc scene stage-3band">
        <div className="mc-top band-top">
          <div className="kicker">OpenAI Cookbook · tiktoken · 2026-12-08 自截</div>
          <h2 className="mc-h2">
            模型看的是<span className="mc-em">格子</span>
          </h2>
        </div>

        <div className="band-main mc-main">
          <figure className="mc-shot">
            <img src="/assets/openai-tokenizer.png" alt="OpenAI Cookbook：tiktoken 把 tiktoken is great 切成六个 token" />
            <figcaption className="label-mono">tiktoken is great → ["t","ik","token"," is"," great","!"]</figcaption>
          </figure>
          <div className="mc-cards">
            <CardGrid
              items={['"t"', '"ik"', '"token"', '" is"', '" great"', '"!"']}
              cols={3}
              activeIndex={5}
            />
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">一句 16 个字符的英文，被切成 6 个 token</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="mc scene stage-3band">
        <div className="mc-top band-top">
          <div className="kicker">上限按 token 算</div>
          <h2 className="mc-h2">
            写满那一刻，<span className="mc-em">断在哪就是哪</span>
          </h2>
        </div>

        <div className="band-main mc-main mc-main--pipe">
          <div className="mc-strip">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={i < 11 ? "mc-cell mc-cell--on" : "mc-cell mc-cell--cut"} />
            ))}
            <div className="mc-cutmark">到顶 · 切</div>
          </div>
          <PipelineFlow
            steps={["前 11 格写满", "第 12 格到顶", "句子被切断"]}
            activeIndex={2}
          />
        </div>

        <div className="band-foot">
          <span className="label-mono">断点由 token 位置决定，不按句号</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mc scene stage-3band">
      <div className="mc-top band-top">
        <div className="kicker">为什么非要有这条线</div>
        <h2 className="mc-h2">
          回答越长，<span className="mc-em">等得越久、烧得越多</span>
        </h2>
      </div>

      <div className="band-main mc-main mc-main--bars">
        <PipelineFlow
          steps={["回答越长", "你等得越久", "算力账单越长"]}
          activeIndex={2}
        />
        <div className="mc-cost">不封顶 = 一句提问，后台能写很久</div>
      </div>

      <div className="band-foot">
        <span className="label-mono">长度直接进账单 · 按 token 计费</span>
      </div>
    </div>
  );
}
