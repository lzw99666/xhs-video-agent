import { Magnifier } from "../../components/viz";
import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

const LETTERS = ["s", "t", "r", "a", "w", "b", "e", "r", "r", "y"];
const R_INDEX = new Set([2, 7, 8]);

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    let rCount = 0;
    return (
      <div className="hk scene stage-3band">
        <div className="band-top hk-top">
          <div className="kicker">strawberry · 10 个字母</div>
          <h1 className="hk-h1">
            <MaskReveal show duration={760}>
              <span>AI 数错&nbsp;</span>
            </MaskReveal>
            <MaskReveal show delay={240} duration={760}>
              <span className="hk-en">strawberry</span>
            </MaskReveal>
            <MaskReveal show delay={520} duration={760}>
              <span>&nbsp;的 r</span>
            </MaskReveal>
          </h1>
        </div>

        <div className="band-main">
          <div className="hk-letters">
            {LETTERS.map((ch, i) => {
              const isR = R_INDEX.has(i);
              if (isR) rCount += 1;
              return (
                <span
                  key={i}
                  className={"hk-tile" + (isR ? " hk-tile--r" : "")}
                  style={{ animationDelay: `${420 + i * 90}ms` }}
                >
                  {ch}
                  {isR ? <em className="hk-tag">{rCount}</em> : null}
                </span>
              );
            })}
          </div>
        </div>

        <div className="band-foot hk-foot">
          <span className="label-mono">十个字母，三个 r · 这题小孩都会 · 它经常答不对</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hk scene stage-3band">
      <div className="band-top hk-top">
        <div className="kicker">2024-12-19 · arXiv:2412.18626</div>
        <h2 className="hk-h2">
          不是段子，<span className="hk-em">有人测过</span>
        </h2>
      </div>

      <div className="band-main">
        <div className="hk-evi">
          <figure className="hk-shot">
            <img src="/assets/arxiv-s1.png" alt="arXiv 摘要原文：LLMs to count the number of r letters in strawberry" />
            <figcaption className="label-mono">论文摘要原文 · 2026-12-06 截取（arXiv:2412.18626）</figcaption>
          </figure>
          <div className="hk-lines">
            <p className="hk-take-l">一堆单词</p>
            <p className="hk-take-l">逐个让模型数</p>
            <p className="hk-take-l hk-take-em">错得很有规律</p>
            <Magnifier className="hk-mag" label="strawberry" />
          </div>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">Fu, Ferrando, Conde, Arriaga, Reviriego · Why Do LLMs Struggle to Count Letters?</span>
      </div>
    </div>
  );
}
