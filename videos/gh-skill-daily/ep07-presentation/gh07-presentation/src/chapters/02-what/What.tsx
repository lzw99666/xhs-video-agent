import type { ChapterStepProps } from "../../registry/types";
import { FolderTree, PipelineFlow } from "../../components/viz";

/** 02 · 缺的是流程（what） */
export default function What({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">它没让 AI 更懂科学</span>
          <span className="g-spacer" />
          <span className="g-mono">missing: workflow</span>
        </div>

        <div className="band-main">
          <div className="g-flow-box">
            <PipelineFlow
              activeIndex={step}
              steps={["先去哪个库查", "怎么翻页", "怎么核验", "出处写在哪"]}
            />
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            AI 回「已补 5 篇」· 你回「查不到」—— 缺的不是知识，是<strong>先查再写的步骤</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">一个技能 = 一个文件夹 + 一份说明书</span>
        <span className="g-spacer" />
        <span className="g-mono">SKILL.md</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-folder-box sm">
            <FolderTree
              items={["skills/", "citation-management/", "SKILL.md"]}
              activeIndex={2}
            />
          </div>

          <div className="g-spec">
            <div className="g-spec-row">
              <span className="k">allowed-tools</span>
              <span className="v">能用哪些工具</span>
            </div>
            <div className="g-spec-row">
              <span className="k">compatibility</span>
              <span className="v">依赖哪些网站</span>
            </div>
            <div className="g-spec-row">
              <span className="k">metadata</span>
              <span className="v">版本 · 最后复核 · 怎么验</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          说明书原文就这么写 —— <strong>写死，不靠自觉</strong>
        </p>
      </div>
    </div>
  );
}
