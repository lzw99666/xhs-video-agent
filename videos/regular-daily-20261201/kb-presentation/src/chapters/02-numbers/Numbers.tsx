import { BarChart } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./numbers.css";

export default function Numbers({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="nb stage-3band">
        <div className="band-top nb-top">
          <div className="nb-kick">Anthropic · 2024-09</div>
          <h2 className="nb-h2">
            前 20 块，<em>5.7%</em> 捞不到答案
          </h2>
        </div>

        <div className="band-main nb-main">
          <ShotFrame
            src="/shots/anthropic-crop.png"
            url="anthropic.com/news/contextual-retrieval"
            alt="Anthropic Contextual Retrieval 原文：5.7% → 3.7%（−35%）与 5.7% → 2.9%（−49%）"
            className="nb-shot"
          />
          <div className="nb-bars">
            <BarChart
              bars={[
                { label: "切完就找", value: 5.7 },
                { label: "每块补 50–100 字", value: 3.7 },
              ]}
              activeIndex={1}
            />
          </div>
        </div>

        <div className="band-foot nb-foot">
          <span>失败率 = 前 20 块里找不到相关内容的占比 · 1 − recall@20</span>
          <span className="nb-src">Anthropic · Introducing Contextual Retrieval · 2024-09-19</span>
        </div>
      </div>
    );
  }

  return (
    <div className="nb stage-3band">
      <div className="band-top nb-top">
        <div className="nb-kick">今天就能改</div>
        <h2 className="nb-h2">
          块 <em>400 token</em>，重叠 <em>0</em>
        </h2>
      </div>

      <div className="band-main nb-main2">
        <div className="nb-param">
          <span className="nb-param-k">块大小</span>
          <span className="nb-param-v">400</span>
          <span className="nb-param-u">token</span>
          <span className="nb-param-n">≈ 中文三四百字，正好一节</span>
        </div>
        <div className="nb-param">
          <span className="nb-param-k">块重叠</span>
          <span className="nb-param-v">0</span>
          <span className="nb-param-u">overlap</span>
          <span className="nb-param-n">先设 0，测完不够再加到 10–20%</span>
        </div>
      </div>

      <div className="band-foot nb-foot">
        <span>两个参数都在知识库的「分段设置」里</span>
        <span className="nb-src">token = 模型切字的最小单位</span>
      </div>
    </div>
  );
}
