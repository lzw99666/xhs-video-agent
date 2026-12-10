import { ChatBubbles, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/**
 * 01 · 钩子（2 步）
 * step 0 = 首帧 = 封面：三份不一样的答案同屏
 * step 1 = 命名：每说一个字掷一次骰子，这套动作叫采样
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">你问 AI · 同一个问题 · 问三遍</div>
          <h1 className="x11-h1">
            三份答案，
            <br />
            三种<em>说法</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="hk-bubbles">
          <ChatBubbles
            activeIndex={3}
            messages={[
              { role: "user", text: "这句话帮我改正式点" },
              { role: "ai", text: "建议改为：请知悉。" },
              { role: "ai", text: "可改为：特此告知。" },
              { role: "ai", text: "其实不用改，原话更自然。" },
            ]}
          />
          </div>
          <div className="hk-tag">第三条 · 结论反了</div>
          <div className="hk-times">
            <span className="hk-time">问第 1 次</span>
            <span className="hk-time">问第 2 次</span>
            <span className="hk-time on">问第 3 次</span>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>同一句提示词，三次不同回答</span>
          <span className="x11-src">S1 OpenAI 帮助中心</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x11-scene stage-3band">
      <div className="band-top">
        <div className="x11-kick">AI 不是在“想”</div>
        <h1 className="x11-h1">
          是在<em>掷骰子</em>
        </h1>
      </div>

      <div className="band-main">
        <LoopArrow label="掷骰子" sublabel="每说一个字 · 一次" />
        <div className="hk-dice-note">
          <span className="x11-chip on">这套动作叫采样</span>
          <span className="x11-chip">你写的文案、代码都受影响</span>
        </div>
      </div>

      <div className="band-foot x11-foot">
        <span>采样 = 从一张表里抽一个接上去</span>
        <span className="x11-src">S3 / S4</span>
      </div>
    </div>
  );
}
