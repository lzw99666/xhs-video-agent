import { CardGrid } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Act.css";

export default function ActChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac scene stage-3band">
        <div className="band-top ac-top">
          <div className="kicker">真正的风险</div>
          <h2 className="ac-h2">
            它<span className="ac-em">不知道自己过期了</span>
          </h2>
        </div>

        <div className="band-main ac-main">
          <div className="ac-bars">
            <div className="ac-bar-row">
              <span className="ac-bar-label">答对的时候</span>
              <span className="ac-bar" />
            </div>
            <div className="ac-bar-row">
              <span className="ac-bar-label">答错的时候</span>
              <span className="ac-bar" />
            </div>
            <div className="ac-bar-note">两条一样长 · 语气一样笃定</div>
          </div>
          <CardGrid
            cols={1}
            items={["答对：一个确定的答案", "答错：也一样确定"]}
            activeIndex={-1}
          />
        </div>

        <div className="band-foot">
          <span className="label-mono">示意 · 语气强度非实测数据</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ac scene stage-3band">
      <div className="band-top ac-top">
        <div className="kicker">今天就能用</div>
        <h2 className="ac-h2">
          两个动作，<span className="ac-em">顺序别反</span>
        </h2>
      </div>

      <div className="band-main ac-main ac-main--cards">
        <CardGrid
          cols={1}
          items={["动手前，先看截止日期", "要新的，就把原文递进去"]}
          activeIndex={-1}
        />
        <div className="ac-hint">文档里那行 Knowledge cutoff · 或开搜索并让它给出来源</div>
      </div>

      <div className="band-foot">
        <span className="label-mono">照这个顺序做：先校准时点，再补材料</span>
      </div>
    </div>
  );
}
