import { BarChart } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./size.css";

export default function Size({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="sz stage-3band">
        <div className="band-top sz-top">
          <div className="sz-kick">Chroma · 2024-07 · 472 个问题 / 5 套语料</div>
          <h2 className="sz-h2">
            先分清<em>两个词</em>
          </h2>
        </div>

        <div className="band-main sz-main">
          <ShotFrame
            src="/shots/chroma-crop.png"
            url="research.trychroma.com/evaluating-chunking"
            alt="Chroma 技术报告：Evaluating Chunking Strategies for Retrieval，2024-07-03"
            className="sz-shot"
          />
          <div className="sz-cards">
            <div className="sz-def">
              <span className="sz-def-k">召回</span>
              <span className="sz-def-v">该捞的，有没有捞到</span>
            </div>
            <div className="sz-def">
              <span className="sz-def-k">精确率</span>
              <span className="sz-def-v">返回里，有多少是真答案</span>
            </div>
          </div>
        </div>

        <div className="band-foot sz-foot">
          <span>token 级评测，text-embedding-3-large，每个问题取 5 块</span>
          <span className="sz-src">Chroma Technical Report · 2024-07-03</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sz stage-3band">
      <div className="band-top sz-top">
        <div className="sz-kick">同一张表 · 同样取 5 块</div>
        <h2 className="sz-h2">
          块越大，<em>噪声越多</em>
        </h2>
      </div>

      <div className="band-main sz-main2">
        <BarChart
          bars={[
            { label: "800 / 400 重叠", value: 1.5 },
            { label: "200 / 无重叠", value: 7 },
          ]}
          activeIndex={-1}
        />
      </div>

      <div className="band-foot sz-foot">
        <span>精确率（%）· 同一张表，召回 89.5% / 88.1% / 85.4%</span>
        <span className="sz-src">Chroma · Evaluating Chunking Strategies · 2024-07-03</span>
      </div>
    </div>
  );
}
