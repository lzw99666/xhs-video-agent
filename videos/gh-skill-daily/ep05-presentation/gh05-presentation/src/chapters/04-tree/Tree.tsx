import type { ChapterStepProps } from "../../registry/types";
import { FolderTree, ListStack } from "../../components/viz";
import croDesc from "../../assets/cro-desc.png";
import triggersFiles from "../../assets/triggers-files.png";

/** 04 · 项目结构树 */
export default function Tree({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">顶层 10 个目录 · 有用的 3 个</span>
          <span className="g-spacer" />
          <span className="g-mono">main</span>
        </div>
        <div className="band-main">
          <div className="g-split-wide">
            <div style={{ position: "relative", height: 860 }}>
              <div className="viz-fill">
                <FolderTree
                  items={[
                    ".agents",
                    ".claude-plugin",
                    ".codex-plugin",
                    ".github",
                    "docs",
                    "evals",
                    "scripts",
                    "skills",
                    "tests",
                    "tools",
                  ]}
                  activeIndex={5}
                />
              </div>
            </div>
            <div className="g-legend">
              <div className="g-legend-row is-on">
                <span className="g-legend-k">skills</span>
                <span className="g-legend-v">说明书</span>
              </div>
              <div className="g-legend-row is-on">
                <span className="g-legend-k">evals</span>
                <span className="g-legend-v">考卷</span>
              </div>
              <div className="g-legend-row is-on">
                <span className="g-legend-k">tools</span>
                <span className="g-legend-v">对外接口</span>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            其余七个目录是插件清单、文档、脚本和测试 —— <strong>先不看</strong>
          </p>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">打开转化技能 · 一句管四件事</span>
          <span className="g-spacer" />
          <span className="g-mono">skills/cro</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-shot-strip">
              <img
                src={croDesc}
                alt="skills/cro/SKILL.md 的 frontmatter：description 一栏写明何时使用该技能、覆盖哪些页面、以及该改用哪个相邻技能"
              />
            </div>
            <div style={{ position: "relative", width: "100%", height: 560 }}>
              <div className="viz-fill">
                <ListStack
                  items={[
                    { label: "用户想干什么" },
                    { label: "会怎么问" },
                    { label: "管哪些页面" },
                    { label: "该找哪个隔壁技能" },
                  ]}
                  activeIndex={3}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            github.com blob 页 · <strong>2026-11-13 实截</strong> · 描述上限 500 字符
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">说明书看完，回到 evals</span>
        <span className="g-spacer" />
        <span className="g-mono">evals/triggers</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-box">
            <img
              src={triggersFiles}
              alt="evals/triggers 目录：README.md、prompts.json 与四份 heldout 题库，README 里写明每份题库的题量与用途"
            />
          </div>
          <div className="g-chips">
            <span className="g-chip on">prompts · 159 题</span>
            <span className="g-chip on">heldout × 4 · 各 106 条</span>
            <span className="g-chip">12 条非营销题</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          github.com 目录页 · <strong>2026-11-13 实截</strong> · heldout = 留出来不看，改描述的人不许读
        </p>
      </div>
    </div>
  );
}
