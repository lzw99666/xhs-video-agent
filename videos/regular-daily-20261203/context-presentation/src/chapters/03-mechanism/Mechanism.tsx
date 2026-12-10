import { ListStack, Magnifier, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Mechanism.css";

export default function MechanismChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="mg-scene stage-3band">
        <div className="band-top">
          <div className="kicker">为什么会漏</div>
          <h2 className="mg-h2">
            每个字，都要和别的字<em>比一遍</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <ListStack
            items={[
              { label: "1 万 token", value: "1 亿对" },
              { label: "10 万 token", value: "100 亿对" },
              { label: "两两比较", value: "n × n" },
              { label: "结果是", value: "比不过来" },
            ]}
            activeIndex={1}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">Transformer · 每两个 token 之间都有一条关系</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="mg-scene stage-3band">
        <div className="band-top">
          <div className="kicker">官方说法</div>
          <h2 className="mg-h2">
            注意力，是有<em>预算</em>的
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="mg-split">
            <figure className="mg-shot">
              <img src="/assets/anthropic-context.png" alt="Anthropic 工程博客原文：context rot 与 attention budget 两段" />
              <figcaption className="label-mono">Anthropic 工程博客 · 2025-09-29</figcaption>
            </figure>
            <div className="mg-bottom">
              <div className="mg-mag">
                <Magnifier label="context rot" />
              </div>
              <p className="mg-side-note">
                上下文越长，
                <br />
                越难准确回忆起里面的信息。
              </p>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">原文：as the number of tokens increases… decreases</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mg-scene stage-3band">
      <div className="band-top">
        <div className="kicker">体验翻译</div>
        <h2 className="mg-h2">
          它其实是<em>跳着读的</em>
        </h2>
      </div>
      <div className="band-main viz-fill">
        <div className="mg-rail">
          <TimelineRail ticks={["第 1 段", "第 8 段", "中间", "第 22 段", "第 30 段"]} activeIndex={0} />
          <span className="mg-glow mg-glow--l" />
          <span className="mg-glow mg-glow--r" />
          <div className="mg-dim">
            <span className="mg-dim-k">中间这截，是暗的</span>
          </div>
          <span className="mg-rail-tip">手电筒照长桌：两头亮，中间暗</span>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">同一份文档，你放的位置不同，它看见的概率不同</span>
      </div>
    </div>
  );
}
