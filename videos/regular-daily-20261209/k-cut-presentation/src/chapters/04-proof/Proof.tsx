import { Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Proof.css";

export default function ProofChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pf scene stage-3band">
        <div className="band-top pf-top">
          <div className="kicker">文档证据 · OpenAI</div>
          <h2 className="pf-h2">
            文档里，<span className="pf-em">单独标了一行</span>
          </h2>
        </div>

        <div className="band-main pf-main">
          <div className="pf-frame">
            <img src="/assets/openai-cutoff-crop.png" alt="OpenAI 模型详情页规格卡" />
            <div className="pf-hl pf-hl--openai" />
          </div>
          <div className="pf-quote">
            <Magnifier className="pf-mag" />
            <div className="pf-quote-text">
              <span className="pf-quote-en">May 18, 2026 knowledge cutoff</span>
              <span className="pf-quote-cn">GPT-6.2 Astra · 知识截止到这一天</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">developers.openai.com · GPT-6.2 Astra 详情页 · 2026-12-09 自截</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pf scene stage-3band">
      <div className="band-top pf-top">
        <div className="pf-row">
          <div className="kicker">文档证据 · Claude</div>
          <div className="pf-stamp">今天 12 / 09</div>
        </div>
        <h2 className="pf-h2">
          四款最新模型，写的是<span className="pf-em">六月</span>
        </h2>
      </div>

      <div className="band-main pf-main">
        <div className="pf-frame">
          <img src="/assets/claude-cutoff-crop.png" alt="Claude 模型总览的可靠知识截止行" />
          <div className="pf-hl pf-hl--claude" />
        </div>
        <div className="pf-chips">
          {["Fable 5.2", "Opus 5.5", "Sonnet 5.5", "Haiku 5.5"].map((m) => (
            <span className="pf-chip" key={m}>
              {m}
              <b>Jun 2026</b>
            </span>
          ))}
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">platform.claude.com · 模型总览 · Reliable knowledge cutoff · 2026-12-09 自截</span>
      </div>
    </div>
  );
}
