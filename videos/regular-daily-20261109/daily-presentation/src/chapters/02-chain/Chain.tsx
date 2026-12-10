import { DocStack, ListStack } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./chain.css";

/**
 * 02 · 它不是算，是接龙（3 步）
 * step 0 = 接龙链：题面 → 续写 → 答案
 * step 1 = 它见过几百万道题，选最像的
 * step 2 = 论文原话：不能真正推理，只复述训练中的步骤
 */
export default function Chain({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="c9 stage-3band">
        <div className="band-top c9-top">
          <div className="c9-kick">为什么</div>
          <h2 className="c9-h2">
            它没在算，它在<em>接龙</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="c9-stack">
            <ListStack
              items={[
                { label: "题面：单价、数量、税率", value: "1" },
                { label: "题面：问你含税总价", value: "2" },
                { label: "它接：先乘，再加", value: "最像" },
                { label: "接出答案", value: "≠ 真值" },
              ]}
              activeIndex={3}
            />
          </div>
        </div>

        <div className="band-foot c9-foot">
          <span>看前一张，出后一张 —— 像不像，比对不对更重要</span>
          <span className="c9-src">机制比喻</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="c9 stage-3band">
        <div className="band-top c9-top">
          <div className="c9-kick">它见过的题</div>
          <h2 className="c9-h2">
            选<em>最像</em>的，不选最对的
          </h2>
        </div>

        <div className="band-main">
          <div className="c9-two">
            <div className="c9-doc">
              <DocStack label="训练时见过的题" />
            </div>
            <div className="c9-side">
              <div className="c9-big hero-num">数百万</div>
              <div className="c9-side-t">
                道题，和它们的解题步骤，被它见过
              </div>
              <div className="c9-div rule" />
              <div className="c9-side-t2">
                新题只有“形状相似”—— 它按形状往下续。续出来的句子通顺，数却是飘的。
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot c9-foot">
          <span>答得通顺 ≠ 算得对</span>
          <span className="c9-src">arXiv:2410.05229</span>
        </div>
      </div>
    );
  }

  return (
    <div className="c9 stage-3band">
      <div className="band-top c9-top">
        <div className="c9-kick">论文原话</div>
        <h2 className="c9-h2">
          它不会真的<em>推理</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="c9-lay">
          <div className="c9-shot">
            <ShotFrame
              src="/assets/arxiv-gsm-symbolic-crop.png"
              url="arxiv.org/abs/2410.05229"
              alt="GSM-Symbolic 论文摘要页（2026-11-09 自截）"
            />
          </div>
          <div className="c9-quote">
            <p>
              “不能做真正的逻辑推理，
              <br />
              只是在复述训练里的解题步骤。”
            </p>
            <span>— 摘要原文 · cannot perform genuine logical reasoning</span>
          </div>
        </div>
      </div>

      <div className="band-foot c9-foot">
        <span>题目一变样，能复述的就变少了</span>
        <span className="c9-src">2026-11-09 自截 · arXiv:2410.05229</span>
      </div>
    </div>
  );
}
