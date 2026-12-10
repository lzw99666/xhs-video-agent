import type { ChapterStepProps } from "../../registry/types";
import { FolderTree, ListStack, PipelineFlow } from "../../components/viz";

const TOP_DIRS = [
  ".agents",
  ".github",
  "archify",
  "benchmarks",
  "community",
  "docs",
  "examples",
  "experiments",
  "integrations",
  "journal",
  "scripts",
  "test",
  "tools",
  "viewer",
  "website",
];

/** 04 · 项目结构树 */
export default function Tree({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">1189 文件</span>
          <span className="g-kicker">15 个顶层目录</span>
          <span className="g-spacer" />
          <span className="g-mono">git tree</span>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <FolderTree items={TOP_DIRS} activeIndex={2} />
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            一千多个文件，顶层只有十几个目录 · <strong>archify</strong> 一眼看得到
          </p>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">真正要看的只有三个</span>
          <span className="g-spacer" />
          <span className="g-mono">3 / 15</span>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "archify", value: "引擎本体" },
                { label: "integrations", value: "适配层" },
                { label: "experiments", value: "作者试验" },
              ]}
              activeIndex={0}
            />
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            引擎本体里：<strong>渲染 · 数据格式 · 校验规则</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">另外两个</span>
        <span className="g-spacer" />
        <span className="g-mono">integrations / experiments</span>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <PipelineFlow
            steps={["integrations", "DeepSeek Harness", "Hermes Agent", "你自己的 agent"]}
            activeIndex={2}
          />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          <strong>experiments</strong> 是作者自己在试的，别当文档看
        </p>
      </div>
    </div>
  );
}
