import { Magnifier, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Evidence.css";

export default function EvidenceChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ev scene stage-3band">
        <div className="band-top ev-top">
          <div className="kicker">论文结论</div>
          <h2 className="ev-h2">
            能认出字母，<span className="ev-em">但数不清</span>
          </h2>
        </div>

        <div className="band-main">
          <div className="ev-wrap">
            <div className="ev-pair">
              <div className="ev-card ev-card--yes">
                <div className="ev-card-k label-mono">认得出</div>
                <div className="ev-card-v">✓</div>
                <div className="ev-card-t">单个 r 它认识</div>
                <Magnifier className="ev-mag" label="r" />
              </div>
              <div className="ev-card ev-card--no">
                <div className="ev-card-k label-mono">数不清</div>
                <div className="ev-card-v">✗</div>
                <div className="ev-card-t">三个 r 就糊涂</div>
              </div>
            </div>
            <figure className="ev-clip">
              <img src="/assets/arxiv-s2.png" alt="arXiv 摘要原文：most models unable to correctly count words in which letters appear more than twice" />
              <figcaption className="label-mono">字母出现超过两次 → 多数模型数不对 · 摘要原文</figcaption>
            </figure>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">strawberry 的 r 正好出现 3 次 · 落在论文的最强错误条件上</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ev scene stage-3band">
      <div className="band-top ev-top">
        <div className="kicker">为什么</div>
        <h2 className="ev-h2">
          它根本没看见<span className="ev-em">这十个字母</span>
        </h2>
      </div>

      <div className="band-main">
        <div className="ev-pipe">
          <PipelineFlow
            className="ev-flow"
            activeIndex={2}
            steps={["单词", "切块", "编号"]}
          />
          <div className="ev-note">
            <span className="ev-note-k label-mono">它读到的</span>
            <span className="ev-note-v">一串数字</span>
            <span className="ev-note-s">字母在进模型之前，已经被打包了</span>
            <div className="ev-ids">
              <span>302</span>
              <span>1618</span>
              <span>19772</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">科普中国 · 2026-11-13 ｜ 分词器 = 第一道关口</span>
      </div>
    </div>
  );
}
