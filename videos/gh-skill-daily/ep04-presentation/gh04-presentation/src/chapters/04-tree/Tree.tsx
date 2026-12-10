import type { ChapterStepProps } from "../../registry/types";
import { FolderTree } from "../../components/viz";
import csvShot from "../../assets/styles-csv.png";

const TOP_DIRS = [
  "cli/ · 288",
  "src/ · 110",
  "stack/ · 35",
  "gallery/ · 40",
  ".claude/ · 307",
  "scripts/ · 13",
  "docs/ · 9",
  "projects/ · 7",
  ".github/ · 12",
  "preview/ · 2",
  "screenshots/ · 2",
  "README / LICENSE",
];

const SRC_TREE = [
  "src/",
  "ui-ux-pro-max/",
  "data/ · 13 张表",
  "scripts/ · search.py",
  "templates/ · 平台模板",
];

/** 04 · 项目结构树 */
export default function Tree({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">846 文件</span>
          <span className="g-kicker">顶层 12 项</span>
          <span className="g-spacer" />
          <span className="g-mono">git tree</span>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <FolderTree items={TOP_DIRS} activeIndex={1} />
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            有用的就三个：<strong>cli 安装器 · src 数据本体 · stack 示例</strong>
          </p>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">真正要看的只有一个</span>
          <span className="g-spacer" />
          <span className="g-mono">src/ui-ux-pro-max</span>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <FolderTree items={SRC_TREE} activeIndex={2} />
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            data 里全是表：<strong>风格 · 配色 · 字体 · 图表</strong>各一张
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="badge-mono is-accent">13 张 csv</span>
        <span className="g-kicker">90 行 · 149 KB</span>
        <span className="g-spacer" />
        <span className="g-mono">styles.csv</span>
      </div>
      <div className="band-main">
        <div className="g-stage-shot" style={{ height: 640 }}>
          <img src={csvShot} alt="styles.csv 的真实 GitHub 页面（裁到表格区）：No / Style Category / Type / Keywords 四列，关键词为极简、玻璃感、野兽派、黏土感等" />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          关键词很直白：极简 · 玻璃感 · 野兽派 · 黏土感 · <strong>2026-11-10 实截</strong>
        </p>
      </div>
    </div>
  );
}
