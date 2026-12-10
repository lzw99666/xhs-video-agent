import { ChatBubbles, DocStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d06.css";

/**
 * 01 · 现象：一眼被认出来（2 步）
 * step 0 = 首帧 = 封面：笔记发出去，评论区第一句是「这看着像 AI 写的」
 * step 1 = 误区：删了词、改了结尾，还是被认出来
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">你用 AI 写的那条笔记 · 发出去</div>
          <h1 className="d06-h1">
            AI 味删不掉，
            <br />
            问题不在<em>词</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="d06-stack" style={{ justifyContent: "center" }}>
            <div className="d06-note">
              <div className="t">上周的读书笔记</div>
              <div className="b">
                这本书讲了三个方法，我整理了一下，效率提升不少……
              </div>
            </div>
            <div className="viz-fill" style={{ height: "52%" }}>
              <ChatBubbles
                messages={[
                  { role: "user", text: "这本书讲了三个方法，效率提升不少……" },
                  { role: "ai", text: "这看着像 AI 写的吧" },
                ]}
                activeIndex={1}
              />
            </div>
          </div>
        </div>

        <div className="band-foot d06-foot">
          <span>你写的 · 发出去 · 被认出来</span>
          <span className="d06-src">场景示意</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d06-scene stage-3band">
      <div className="band-top">
        <div className="d06-kick">删了词 · 改了结尾</div>
        <h1 className="d06-h1">
          还是被<em>认出来</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="viz-fill" style={{ height: "84%", width: "76%", margin: "0 auto" }}>
          <DocStack label="改了三遍的稿子" />
        </div>
        <div className="d06-strikes">
          <span className="d06-strike">赋能</span>
          <span className="d06-strike">希望有用</span>
          <span className="d06-strike">显著提升</span>
        </div>
      </div>

      <div className="band-foot d06-foot">
        <span>发出去是想让人看完，结果先被怀疑是不是你写的</span>
        <span className="d06-src">现象</span>
      </div>
    </div>
  );
}
