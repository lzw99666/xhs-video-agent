import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

const ROOT_A = [
  [".agents/", "dir", ""],
  [".agents/adr/", "dir", ""],
  [".agents/adr/0001-*.md", "file", ""],
  [".agents/changeset/", "dir", ""],
  [".agents/install-block.md", "file", ""],
  [".claude-plugin/", "dir", ""],
  [".github/", "dir", ""],
  ["AGENTS.md", "file", ""],
  ["CLAUDE.md", "file", ""],
  ["SCOPE.md", "file", ""],
  ["GLOSSARY.md", "file", ""],
  ["README.md", "file", ""],
  ["docs/", "dir", ""],
] as const;

function Row({ p, cls, tag }: { p: readonly [string, string, string]; cls?: string; tag?: string }) {
  const [name, kind, ] = p;
  return (
    <div className={`row ${cls ?? ""}`}>
      <span className="ico">{kind === "dir" ? "📁" : "📄"}</span>
      <span className={`name ${kind === "dir" ? "dir" : ""}`}>{name}</span>
      {tag && <span className="tag">{tag}</span>}
    </div>
  );
}

export default function TreeChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><b>mattpocock</b> / skills</span>
            <span className="gh-tab">结构</span>
          </div>
          <div className="gh-body">
            <div className="kicker">仓库根目录，先看结构</div>
            <div className="gh-tree">
              {ROOT_A.map((r, i) => <Row key={i} p={r} />)}
              <div className="row muted"><span className="ico">…</span><span className="name">+ 287 个文件（git tree 实测）</span></div>
              <div className="gh-fade" />
            </div>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 1) {
    const agents = [
      [".agents/", "dir", "私藏配置"],
      [".agents/adr/", "dir", "架构决策"],
      [".agents/adr/0001-*.md", "file", ""],
      [".agents/changeset/", "dir", "变更提案"],
      [".agents/install-block.md", "file", ""],
      [".agents/invocation.md", "file", ""],
      [".agents/writing-docs.md", "file", ""],
    ] as const;
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><b>mattpocock</b> / skills</span>
            <span className="gh-tab">.agents</span>
          </div>
          <div className="gh-body">
            <div className="kicker">作者的私藏配置</div>
            <div className="gh-tree">
              {agents.map((r, i) => <Row key={i} p={r} cls="hot" />)}
              <div className="gh-fade" />
            </div>
            <p className="gh-note"><b>.agents/</b> 是他真在用的 agent 配置：架构决策（adr）和一堆变更提案。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 2) {
    const plugin = [
      [".claude-plugin/", "dir", "插件清单"],
      [".claude-plugin/marketplace.json", "file", ""],
      [".claude-plugin/plugin.json", "file", ""],
    ] as const;
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><b>mattpocock</b> / skills</span>
            <span className="gh-tab">.claude-plugin</span>
          </div>
          <div className="gh-body">
            <div className="kicker">它其实是个插件</div>
            <div className="gh-tree">
              {plugin.map((r, i) => <Row key={i} p={r} cls="hot" />)}
              <div className="gh-fade" />
            </div>
            <p className="gh-note">有 <b>plugin.json</b> 清单 —— 装完<b>自动更新</b>，不用你管。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 3) {
    const skills = [
      ["skills/", "dir", "真正的技能"],
      ["skills/engineering/", "dir", "工程类"],
      ["  ├ tdd/", "dir", "测试驱动"],
      ["  ├ diagnosing-bugs/", "dir", "查 bug"],
      ["  ├ to-spec/", "dir", "先定 spec"],
      ["  └ improve-arch/", "dir", "改架构"],
      ["skills/productivity/", "dir", "效率类"],
      ["  ├ grill-me/", "dir", "对齐需求"],
      ["  └ grill-with-docs/", "dir", "共享语言"],
    ] as const;
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo"><b>mattpocock</b> / skills</span>
            <span className="gh-tab">skills</span>
          </div>
          <div className="gh-body">
            <div className="kicker">真正的技能在这儿</div>
            <div className="gh-tree">
              {skills.map((r, i) => <Row key={i} p={r} cls="hot" />)}
              <div className="gh-fade" />
            </div>
            <p className="gh-note">分 <b>engineering / productivity</b> 两类（README 确认）。名字只是示意，全量以仓库为准。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 4 — summary
  return (
    <div className="gh-scene gh-center">
      <div className="kicker">所以仓库长这样</div>
      <h1 className="hero" style={{ maxWidth: "22ch" }}>
        <MaskReveal show duration={700}>
          <span>结构清清楚楚，<span className="hl">挑你需要的搬</span>。</span>
        </MaskReveal>
      </h1>
      <div className="gh-badges" style={{ justifyContent: "center" }}>
        <span className="gh-badge">.agents 配置</span>
        <span className="gh-badge">.claude-plugin 插件</span>
        <span className="gh-badge">skills 工程/效率</span>
      </div>
    </div>
  );
}
