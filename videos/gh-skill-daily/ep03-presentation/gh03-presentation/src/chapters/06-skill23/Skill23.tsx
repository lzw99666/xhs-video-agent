import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";
import explainer from "../../assets/explainer-p99-zh.png";

/** 06 · 技能②③：图型与一问一页 */
export default function Skill23({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">架构图只是其中一种</span>
          <span className="g-spacer" />
          <span className="g-mono">10 types</span>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "Sequence 时序", value: "调用顺序" },
                { label: "Data Flow 数据流", value: "管道血缘" },
                { label: "Lifecycle 状态机", value: "重试取消" },
                { label: "ERD 表关系", value: "键与基数" },
                { label: "Class 类图", value: "继承实现" },
                { label: "Tree 目录树", value: "单父层级" },
                { label: "Timeline 时间线", value: "事故复盘" },
              ]}
              activeIndex={0}
            />
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">描述场景时，它会提醒你用哪种</p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="badge-mono is-accent">一问一页</span>
        <span className="g-kicker">一张图装不下的问题</span>
        <span className="g-spacer" />
        <span className="g-mono">explainer</span>
      </div>
      <div className="band-main">
        <div className="g-stage-shot" style={{ height: 720 }}>
          <img src={explainer} alt="archify 生成的中文一问一页：P99 尾延迟分析" />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          结论在前 · 每格一个问题 · <strong>带出处</strong>
        </p>
      </div>
    </div>
  );
}
