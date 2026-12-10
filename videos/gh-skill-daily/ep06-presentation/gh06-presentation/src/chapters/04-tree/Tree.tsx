import type { ChapterStepProps } from "../../registry/types";
import { FolderTree } from "../../components/viz";
import skillsDir from "../../assets/skills-dir.png";

/** 04 · 项目结构树（Skill 日报固定章） */
export default function Tree({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">633 个文件 · 有用的 3 个目录</span>
          <span className="g-spacer" />
          <span className="g-mono">main</span>
        </div>
        <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", aspectRatio: "1.125" }}>
            <div className="viz-fill">
              <FolderTree
                items={[
                  ".claude-plugin",
                  ".github",
                  "agents",
                  "assets",
                  "data",
                  "docs",
                  "extensions",
                  "hooks",
                  "schema",
                  "scripts",
                  "skills",
                  "tests",
                ]}
                activeIndex={10}
              />
            </div>
          </div>
          <div className="g-chips">
            <span className="g-chip on">skills / 174 文件 · 检查清单</span>
            <span className="g-chip on">agents / 20 · 二十个专家</span>
            <span className="g-chip on">tests / 206 · 二百零六份测试</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
          <p className="g-foot-note">
            全仓 633 个文件，其余是扩展、脚本、文档 —— <strong>先看这三个</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">29 个目录 = 29 项检查</span>
        <span className="g-spacer" />
        <span className="g-mono">skills/</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-box">
            <img
              src={skillsDir}
              alt="github.com/AgriciDaniel/claude-seo/tree/main/skills 目录页：seo-agentic、seo-audit、seo-backlinks、seo-schema、seo-sitemap、seo-technical 等 29 个技能目录"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          <div className="g-chips">
            <span className="g-chip on">seo-technical</span>
            <span className="g-chip on">seo-content</span>
            <span className="g-chip on">seo-schema</span>
            <span className="g-chip on">seo-sitemap</span>
            <span className="g-chip on">seo-geo</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          github.com 目录页 · <strong>2026-12-01 实截</strong> · 一项检查一个文件夹，改动可追
        </p>
      </div>
    </div>
  );
}
