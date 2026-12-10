import type { ChapterStepProps } from "../../registry/types";
import { ListStack, PipelineFlow } from "../../components/viz";

/** 06 · 技能②③：检查与换肤 */
export default function Skill23({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">第二类</span>
          <span className="g-kicker">交付前检查</span>
          <span className="g-spacer" />
          <span className="g-mono">pre-delivery</span>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "图标：不用 emoji 凑", value: "SVG" },
                { label: "正文对比度", value: "≥ 4.5:1" },
                { label: "tab 键焦点", value: "可见" },
                { label: "系统「减少动效」", value: "必须尊重" },
              ]}
              activeIndex={1}
            />
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            每条都<strong>能当场验</strong>，不靠「我觉得还行」
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="badge-mono is-accent">第三类</span>
        <span className="g-kicker">救老项目</span>
        <span className="g-spacer" />
        <span className="g-mono">retheme</span>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <PipelineFlow
            steps={[
              "读现有颜色变量",
              "换成语义色板",
              "逐组件替换",
              "验深色模式 + 对比度",
            ]}
            activeIndex={2}
          />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          不推倒重来：<strong>结构不动，只换 token</strong>
        </p>
      </div>
    </div>
  );
}
