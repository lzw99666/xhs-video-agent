import { ListStack, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac scene stage-3band">
        <div className="band-top ac-top">
          <div className="kicker">别给形容词，给尺子</div>
          <h2 className="ac-h2">
            把「简短点」换成<span className="ac-em">三个条件</span>
          </h2>
        </div>

        <div className="band-main ac-main">
          <div className="ac-old">
            <span className="ac-old-tag">旧说法</span>
            <span className="ac-old-word">简短点 · 别啰嗦</span>
            <span className="ac-old-note">模型不知道短到多少</span>
          </div>
          <div className="ac-term">
            <Terminal
              title="发给 AI 的指令"
              lines={["写一条小红书简介", "50 字以内，只输出正文，不要解释"]}
            />
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">有数字 · 有边界 · 有格式 —— 这三样，形容词给不了</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ac scene stage-3band">
      <div className="band-top ac-top">
        <div className="kicker">还嫌多：两个降载办法</div>
        <h2 className="ac-h2">
          给样例，或者<span className="ac-em">拆成两次</span>
        </h2>
      </div>

      <div className="band-main ac-main">
        <div className="ac-cards">
          <ListStack
            activeIndex={1}
            items={[
              { label: "办法一 · 贴一段样例", value: "照长度写" },
              { label: "办法二 · 先列 3 点", value: "只展开 1 点" },
            ]}
          />
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">把一次长输出，拆成两次短输出</span>
      </div>
    </div>
  );
}
