import { ChatBubbles, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="hk scene stage-3band">
        <div className="band-top hk-top">
          <div className="kicker">AI 断句 · 2026</div>
          <h1 className="hk-h1">
            断在<span className="hk-em">「因此，」</span>
          </h1>
        </div>

        <div className="band-main hk-main">
          <div className="hk-chat-wrap">
            <ChatBubbles
              messages={[
                { role: "user", text: "帮我写个排序函数" },
                { role: "ai", text: "先把数组分成两半，再递归处理，因此，" },
                { role: "user", text: "继续" },
              ]}
              activeIndex={-1}
            />
            <div className="hk-cut">断在这 · 光标停住</div>
          </div>
          <div className="hk-note">一次回答，说到一半，没了</div>
        </div>

        <div className="band-foot">
          <span className="label-mono">示意图 · 断点位置因人而异</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hk scene stage-3band">
      <div className="band-top hk-top">
        <div className="kicker">先排掉两个误会</div>
        <h2 className="hk-h2">
          不是网卡，也不是<span className="hk-em">偷懒</span>
        </h2>
      </div>

      <div className="band-main hk-main hk-main--quota">
        <div className="hk-strip">
          <div className="hk-strip-head">
            <span>一次回答的格子</span>
            <span className="hk-strip-tag">满</span>
          </div>
          <div className="hk-cells">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className={i === 9 ? "hk-cell hk-cell--full" : "hk-cell"} />
            ))}
          </div>
          <div className="hk-strip-sub">写满就停，不管句子有没有说完</div>
        </div>
        <div className="hk-list">
          <ListStack
            items={[
              { label: "不是网卡了", value: "×" },
              { label: "不是它偷懒", value: "×" },
              { label: "是格子写满了", value: "✓" },
            ]}
            activeIndex={2}
          />
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">输出的长度是请求参数，不是运气</span>
      </div>
    </div>
  );
}
