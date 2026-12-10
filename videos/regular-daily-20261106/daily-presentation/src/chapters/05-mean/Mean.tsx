import { DocStack, ListStack, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d06.css";

/**
 * 05 · 机制：它在求平均（3 步）
 * 16 只挑最常出现的那个 / 17 收成一叠=平均值 / 18 平均值没有名字
 */
export default function Mean({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">为什么躲不掉</div>
          <h1 className="d06-h1 sm">
            每次只挑<em>最常出现</em>的那个
          </h1>
        </div>
        <div className="band-main two">
          <div className="viz-fill">
            <LoopArrow label="写一个字" sublabel="算概率 · 挑最高的 · 接着写" />
          </div>
          <div className="d06-stack">
            <div className="d06-chip accent">最上面那张 = 被选中</div>
            <div className="viz-fill" style={{ height: "80%" }}>
              <ListStack
                items={[
                  { label: "的", value: "最常见" },
                  { label: "至关重要", value: "很常见" },
                  { label: "深入探讨", value: "被选中" },
                ]}
                activeIndex={2}
              />
            </div>
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>它不知道你是谁，也不知道上周三发生了什么</span>
          <span className="d06-src">机制</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">几十万种说法</div>
          <h1 className="d06-h1 sm">
            最后收成<em>一张</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill" style={{ height: "86%", width: "70%", margin: "0 auto" }}>
            <DocStack label="平均值" />
          </div>
          <div className="d06-mark">最多人用过的说法，就是最没有你痕迹的说法</div>
        </div>
        <div className="band-foot d06-foot">
          <span>所以删词只治表面：把一个平均值换成另一个平均值</span>
          <span className="d06-src">机制 → 药方</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d06-scene stage-3band">
      <div className="band-top">
        <div className="d06-kick">平均值没有名字，也没有那一天</div>
        <h1 className="d06-h1 sm">
          改稿前先问<em>一句</em>
        </h1>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <ListStack
            items={[
              { label: "这是谁的事？", value: "一个具体的人" },
              { label: "发生在哪一天？", value: "一个具体的时间" },
              { label: "哪一次翻过车？", value: "一次具体的事故" },
            ]}
            activeIndex={0}
          />
        </div>
      </div>
      <div className="band-foot d06-foot">
        <span>这三问，就是下一段要补进去的东西</span>
        <span className="d06-src">过渡</span>
      </div>
    </div>
  );
}
