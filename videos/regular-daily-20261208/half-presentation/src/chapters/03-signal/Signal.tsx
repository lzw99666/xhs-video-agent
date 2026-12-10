import { CardGrid } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Signal.css";

export default function SignalChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="sg scene stage-3band">
        <div className="band-top sg-top">
          <div className="kicker">Claude Messages API · 2026-12-08 自截</div>
          <h2 className="sg-h2">
            停下来的原因，<span className="sg-em">写在一个列表里</span>
          </h2>
        </div>

        <div className="band-main sg-main">
          <figure className="sg-shot">
            <div className="sg-chrome">
              <span className="sg-dot" /><span className="sg-dot" /><span className="sg-dot" />
              <span className="sg-url">platform.claude.com/docs/en/api/messages</span>
            </div>
            <img src="/assets/claude-stop-reason.png" alt="Claude 文档 StopReason：end_turn / max_tokens / stop_sequence" />
          </figure>
          <div className="sg-callout">撞上限 → max_tokens</div>
          <div className="sg-cards">
            <CardGrid
              items={["end_turn · 说完了", "max_tokens · 撞上限"]}
              cols={2}
              activeIndex={1}
            />
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">StopReason = "end_turn" or "max_tokens" or "stop_sequence"</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sg scene stage-3band">
      <div className="band-top sg-top">
        <div className="kicker">官方原文</div>
        <h2 className="sg-h2">
          上限是个<span className="sg-em">必填参数</span>
        </h2>
      </div>

      <div className="band-main sg-main">
        <div className="sg-quote">
          <p className="sg-quote-en">"The maximum number of tokens to generate before stopping."</p>
          <p className="sg-quote-cn">生成到这个数，就必须停。</p>
        </div>
        <div className="sg-cards sg-cards--three">
          <CardGrid
            items={["参数名 max_tokens", "文档没标 optional · 必填", "思考用掉的 token 也算"]}
            cols={1}
            activeIndex={2}
          />
        </div>
        <div className="sg-extra">没到上限，也可能自己停 — 所以别看长度猜</div>
      </div>

      <div className="band-foot">
        <span className="label-mono">Claude API Reference · max_tokens · 2026-12-08 抓取</span>
      </div>
    </div>
  );
}
