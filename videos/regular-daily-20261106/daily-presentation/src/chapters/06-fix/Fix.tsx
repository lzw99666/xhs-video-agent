import { CardGrid } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d06.css";

/**
 * 06 · 药方：加具体（2 步）
 * 19 改前 / 改后 / 20 三个动作 + 回收开场
 */
export default function Fix({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">改一句试试</div>
          <h1 className="d06-h1 sm">
            多的不是修饰，是<em>信息</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="d06-stack" style={{ justifyContent: "center" }}>
            <div className="d06-ba">
              <div className="d06-line before">
                <span className="taghead">改前 · 平均值</span>
                很多用户反馈体验提升。
              </div>
              <div className="d06-line after">
                <span className="taghead">改后 · 你自己</span>
                上周三，一个开面馆的读者说，他终于不用手动录单了。
              </div>
            </div>
            <div className="d06-annos">
              <span className="d06-anno">具体的时间</span>
              <span className="d06-anno">具体的身份</span>
              <span className="d06-anno">一件具体的事</span>
            </div>
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>改的不是词，是往里塞了一件只有你知道的事</span>
          <span className="d06-src">示例 · 非真实采访</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d06-scene stage-3band">
      <div className="band-top">
        <div className="d06-kick">今天就能做的</div>
        <h1 className="d06-h1">
          三个<em>动作</em>
        </h1>
      </div>
      <div className="band-main">
        <div className="viz-fill" style={{ height: "90%" }}>
          <CardGrid
            items={["给人一个身份", "给数字一个出处", "给结论配一次失败"]}
            cols={1}
            activeIndex={2}
          />
        </div>
      </div>
      <div className="band-foot d06-foot">
        <span>改完再发，评论区就不会再问你是不是用 AI 写的</span>
        <span className="d06-src">回收开头</span>
      </div>
    </div>
  );
}
