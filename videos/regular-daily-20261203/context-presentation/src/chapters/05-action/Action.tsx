import { BrowserWindow, ChatBubbles, LoopArrow, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac-scene stage-3band">
        <div className="band-top">
          <div className="kicker">动作 1</div>
          <h2 className="ac-h2">
            写在<em>第一句</em>，或者最后一行
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="ac-doc">
            <BrowserWindow url="三十页的合同.pdf" highlight={0} />
            <span className="ac-band ac-band--top">你的问题写在这</span>
            <span className="ac-band ac-band--bottom">或者写在这</span>
            <span className="ac-mid">第 12 页：条款在这，但它最不容易看到</span>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">三十页的 PDF，你要问第十二页的条款</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ac-scene stage-3band">
        <div className="band-top">
          <div className="kicker">动作 2 · 整篇没法只放一句</div>
          <h2 className="ac-h2">
            那就<em>切开问</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <PipelineFlow steps={["先要提纲", "按段来问", "一次一章", "跨章再问"]} activeIndex={2} />
        </div>
        <div className="band-foot">
          <span className="label-mono">一次只喂一章，比整本塞进去准得多</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="ac-scene stage-3band">
        <div className="band-top">
          <div className="kicker">动作 3</div>
          <h2 className="ac-h2">
            先让它<em>摘原句</em>，再回答
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="ac-chat">
            <ChatBubbles
              messages={[
                { role: "user", text: "第 12 页违约金怎么算？" },
                { role: "ai", text: "原文：「按日万分之五」" },
                { role: "ai", text: "逾期 30 天，约 1.5%" },
              ]}
              activeIndex={2}
            />
            <div className="ac-hint card">
              <span className="ac-hint-k">摘不出来</span>
              <span className="ac-hint-v">= 这段它没真读到</span>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">引号里必须有原文，否则答案不算数</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ac-scene stage-3band">
      <div className="band-top">
        <div className="kicker">回收</div>
        <h2 className="ac-h2">
          能装下 <em>≠</em> 都看见
        </h2>
      </div>
      <div className="band-main viz-fill">
        <div className="ac-loop">
          <LoopArrow label="128K" sublabel="能装下 ≠ 都看见" />
          <div className="ac-tags">
            <span className="ac-tag">第一句</span>
            <span className="ac-tag">最后一行</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">关键那句，放手电筒照得到的地方</span>
      </div>
    </div>
  );
}
