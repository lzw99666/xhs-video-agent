import { BarChart, CardGrid, DocStack, Magnifier, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d06.css";

/**
 * 03 · 第二层：句子（5 步）
 * 9 句长太齐 / 10 人与 AI 的句长对照 / 11 自查：念出来
 * 12 20 个结构特征 99% / 13 不是 A，而是 B
 */
export default function Sentences({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">第二层 · 句子</div>
          <h1 className="d06-h1 sm">
            句长太<em>整齐</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill" style={{ height: "88%" }}>
            <BarChart
              bars={[
                { label: "", value: 10 },
                { label: "", value: 10 },
                { label: "", value: 10 },
                { label: "", value: 10 },
                { label: "", value: 10 },
                { label: "", value: 10 },
                { label: "", value: 10 },
                { label: "", value: 10 },
              ]}
              activeIndex={7}
            />
          </div>
          <div className="d06-mark">一段读下来，像节拍器</div>
        </div>
        <div className="band-foot d06-foot">
          <span>不是词的问题了，是句子的排布</span>
          <span className="d06-src">S3 结构特征</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">人写东西</div>
          <h1 className="d06-h1 sm">
            是<em>高低不齐</em>的
          </h1>
        </div>
        <div className="band-main">
          <div className="d06-stack" style={{ height: "100%" }}>
            <div className="d06-chip accent">人 · 长短交错</div>
            <div className="viz-fill" style={{ height: "82%" }}>
              <BarChart
                bars={[
                  { label: "", value: 4 },
                  { label: "", value: 36 },
                  { label: "", value: 12 },
                  { label: "", value: 40 },
                  { label: "", value: 6 },
                  { label: "", value: 28 },
                ]}
                activeIndex={5}
              />
            </div>
          </div>
          <div className="d06-stack">
            <div className="d06-chip">AI · 挤在中间</div>
            <div className="viz-fill" style={{ height: "82%" }}>
              <BarChart
                bars={[
                  { label: "", value: 18 },
                  { label: "", value: 18 },
                  { label: "", value: 18 },
                  { label: "", value: 18 },
                  { label: "", value: 18 },
                  { label: "", value: 18 },
                ]}
                activeIndex={5}
              />
            </div>
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>人会有五个字的短句，也会有四十个字的长句</span>
          <span className="d06-src">S3</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">怎么自查</div>
          <h1 className="d06-h1 sm">
            念出来，<em>卡一下就改</em>
          </h1>
        </div>
        <div className="band-main two">
          <div className="viz-fill">
            <DocStack label="你昨天写的一段" />
          </div>
          <div className="viz-fill">
            <Magnifier label="卡住的那一句" />
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>不用懂理论，嘴比眼睛准</span>
          <span className="d06-src">自查动作</span>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">这不是感觉</div>
          <h1 className="d06-h1 sm">
            只数结构，<em>九成九</em>分得开
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill" style={{ height: "88%", width: "62%", margin: "0 auto" }}>
            <PipelineFlow
              steps={["一句文本", "数 20 个结构特征", "人 / AI 判定"]}
              activeIndex={2}
            />
          </div>
          <div className="d06-big">
            99<small>%</small>
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>全程不读语义，只量长度和用词</span>
          <span className="d06-src">S3 Desaire et al.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d06-scene stage-3band">
      <div className="band-top">
        <div className="d06-kick">清单里另列了一条句式</div>
        <h1 className="d06-h1 sm">
          不是 A，<em>而是 B</em>
        </h1>
      </div>
      <div className="band-main">
        <div className="viz-fill" style={{ height: "86%" }}>
          <CardGrid
            items={["这不是一次更新，", "而是一次革命。"]}
            cols={1}
            activeIndex={1}
          />
        </div>
      </div>
      <div className="band-foot d06-foot">
        <span>一段里出现两次，基本藏不住</span>
        <span className="d06-src">S1</span>
      </div>
    </div>
  );
}
