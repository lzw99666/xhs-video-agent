import { ChatBubbles } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Close.css";

export default function CloseChapter({ step }: ChapterStepProps) {
  void step;
  return (
    <div className="cl scene stage-3band">
      <div className="band-top cl-top">
        <div className="kicker">下次再看到它</div>
        <h2 className="cl-h2">
          不是你给它的题太难
        </h2>
      </div>

      <div className="band-main cl-main">
        <div className="cl-chat">
          <ChatBubbles
            messages={[
              { role: "user", text: "帮我写个排序函数" },
              { role: "ai", text: "先把数组分成两半，再递归处理，因此，" },
            ]}
            activeIndex={-1}
          />
        </div>
        <div className="cl-line">
          那是你给它的<span className="cl-em">那一格</span>，用完了
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">一次回答 = 一格配额</span>
      </div>
    </div>
  );
}
