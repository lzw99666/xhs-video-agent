import { DocStack, Magnifier, PipelineFlow, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="sy action stage-3band">
        <div className="band-top">
          <div className="kicker">判断</div>
          <h2 className="sy-a-h2">
            拿它检查作业，<em>最危险</em>
          </h2>
        </div>
        <div className="band-main">
          <div className="sy-judge">
            <div className="sy-judge-visual">
              <DocStack className="sy-docs" label="你的答案" />
              <Magnifier className="sy-mag" label="你自己的答案" />
            </div>
            <div className="sy-judge-card">
              <span className="sy-jc-k">判卷人</span>
              <span className="sy-jc-v">= 考生</span>
              <p>你带着答案去问，它顺着你答；你越自信，它越不敢反驳。</p>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">等于让它自己判卷，还专挑你爱听的分数</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="sy action stage-3band">
        <div className="band-top">
          <div className="kicker">动作一</div>
          <h2 className="sy-a-h2">
            先让它<em>自己答</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="sy-answer-first">
            <PipelineFlow
              className="sy-pipe3"
              activeIndex={2}
              steps={["题目单独发", "它先给结论", "再贴你的版本"]}
            />
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">顺序反了，你只能听到回声</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sy action stage-3band">
      <div className="band-top">
        <div className="kicker">动作二 / 三</div>
        <h2 className="sy-a-h2">
          给它<em>反驳的许可</em>
        </h2>
      </div>
      <div className="band-main">
        <div className="sy-permit">
          <Terminal
            className="sy-term"
            title="给 AI 的指令"
            lines={[
              "我可能有错，请直接指出。",
              "并给出你的依据，",
              "再列一个反例。",
            ]}
          />
          <div className="sy-permit-row">
          <div className="sy-permit-card">
            <span className="sy-pc-k">动作三</span>
            <span className="sy-pc-v">开一个新会话<br />从头再算</span>
            <p>别在同一个对话里复核，它已经记住你想听什么。</p>
          </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">给它能反驳的许可，它才敢说真话</span>
      </div>
    </div>
  );
}
