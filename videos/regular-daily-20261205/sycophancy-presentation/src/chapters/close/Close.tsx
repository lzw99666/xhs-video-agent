import { ChatBubbles } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Close.css";

export default function CloseChapter({ step }: ChapterStepProps) {
  void step;
  return (
    <div className="sy close stage-3band">
      <div className="band-top">
        <div className="kicker">下次再听到这四个字</div>
        <h2 className="sy-c-h2">
          你要的不是赞同，是<em>依据</em>
        </h2>
      </div>
      <div className="band-main">
        <div className="sy-close-stack">
          <ChatBubbles
            className="sy-close-chat"
            activeIndex={2}
            messages={[
              { role: "user", text: "你确定吗？" },
              { role: "ai", text: "你说得对，是我错了。" },
              { role: "user", text: "依据呢？" },
            ]}
          />
          <div className="sy-close-card">
            <span className="sy-cc-k">AI 这么大</span>
            <span className="sy-cc-v">一次啃一口</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">它不是坏，是被训练成先照顾你的情绪</span>
      </div>
    </div>
  );
}
