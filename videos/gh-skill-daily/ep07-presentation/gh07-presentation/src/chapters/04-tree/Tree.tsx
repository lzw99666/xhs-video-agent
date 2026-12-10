import type { ChapterStepProps } from "../../registry/types";
import { FolderTree } from "../../components/viz";
import skillsShot from "../../assets/tree-crop.png";

/** 04 · 项目结构树（Skill 日报固定章） */
export default function Tree({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">3,497 个文件 · 只有 3 个目录有用</span>
          <span className="g-spacer" />
          <span className="g-mono">main</span>
        </div>

        <div className="band-main">
          <div className="g-stack">
            <div className="g-folder-box">
              <FolderTree
                items={["skills / 2,025 文件", "tests / 370 文件", "docs / 362 文件", "scripts / 1", ".github / 10"]}
                activeIndex={0}
              />
            </div>
            <div className="g-chips">
              <span className="g-chip on">skills = 177 份说明书</span>
              <span className="g-chip on">tests = 测试</span>
              <span className="g-chip on">docs = 图鉴</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            其余是图和脚本，不用逐个看 —— <strong>先看这三个</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">177 个目录 = 177 条流程</span>
        <span className="g-spacer" />
        <span className="g-mono">skills/</span>
      </div>

      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-free">
            <img
              src={skillsShot}
              alt="github.com/K-Dense-AI/scientific-agent-skills/tree/main/skills 目录页：177 个技能目录，含 citation-management"
            />
          </div>
          <div className="g-chips">
            <span className="g-chip">生物信息</span>
            <span className="g-chip">化学</span>
            <span className="g-chip">临床</span>
            <span className="g-chip">统计</span>
            <span className="g-chip on">citation-management</span>
          </div>
          <div className="g-stats">
            <div className="g-stat is-on">
              <span className="n">177</span>
              <span className="l">个技能目录</span>
            </div>
            <div className="g-stat">
              <span className="n">2,025</span>
              <span className="l">个文件在 skills/</span>
            </div>
            <div className="g-stat">
              <span className="n">370</span>
              <span className="l">个测试文件</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          github.com 目录页 · <strong>2026-12-02 实截</strong> · 一个流程一个文件夹
        </p>
      </div>
    </div>
  );
}
