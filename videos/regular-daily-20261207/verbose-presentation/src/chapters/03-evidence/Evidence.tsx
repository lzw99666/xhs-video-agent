import { CardGrid } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Evidence.css";

export default function EvidenceChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ev scene stage-3band">
        <div className="band-top ev-top">
          <div className="kicker">不是错觉 · 2023-10 · arXiv:2310.10076</div>
          <h2 className="ev-h2">
            有人<span className="ev-em">专门测过</span>
          </h2>
        </div>

        <div className="band-main ev-main">
          <div className="ev-quote">
            <p className="ev-quote-en">“GPT-4 prefers longer answers more than humans.”</p>
            <p className="ev-quote-cn">同样质量的两个答案，GPT-4 比人还偏爱长的那份。</p>
          </div>
          <figure className="ev-shot">
            <img src="/assets/arxiv-verbosity.png" alt="arXiv 摘要：verbosity bias，GPT-4 比人更偏爱长答案" />
            <figcaption className="label-mono">arXiv:2310.10076 摘要原页 · 2026-12-07 截取</figcaption>
          </figure>
          <div className="ev-cards">
            <CardGrid items={["成对答案", "质量相近"]} cols={2} activeIndex={0} />
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">Saito, Wachi, Wataoka, Akimoto · 筑波大学 / RIKEN AIP</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ev scene stage-3band">
      <div className="band-top ev-top">
        <div className="kicker">2025 复测 · arXiv:2506.05339 · ICLR 2026</div>
        <h2 className="ev-h2">
          内容不改，<span className="ev-em">只拉长</span>
        </h2>
      </div>

      <div className="band-main ev-main">
        <div className="ev-stats">
          <div className="ev-stat">
            <span className="ev-stat-num">60%</span>
            <span className="ev-stat-cap">只拉长，打分模型就选了它</span>
          </div>
          <div className="ev-stat ev-stat--warn">
            <span className="ev-stat-num">40%</span>
            <span className="ev-stat-cap">这个选择和人的判断对不上</span>
          </div>
        </div>
        <figure className="ev-shot">
          <img src="/assets/arxiv-fluff.png" alt="arXiv 摘要：超过 60% 的情形选了被放大的版本，错判约 40%" />
          <figcaption className="label-mono">arXiv:2506.05339 摘要原页 · 2026-12-07 截取</figcaption>
        </figure>
        <div className="ev-cards">
          <CardGrid items={["五种表面特征", "只放大长度"]} cols={2} activeIndex={0} />
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">Bharadwaj, Malaviya, Joshi, Yatskar · 长度 / 结构 / 术语 / 谄媚 / 含糊</span>
      </div>
    </div>
  );
}
