import type { ChapterStepProps } from "../../registry/types";
import { FolderTree } from "../../components/viz";
import templatesShot from "../../assets/templates-list.png";
import "./tree.css";

const TOP_ROWS = [
  ".claude-plugin/",
  "bold-template-pack/",
  "plugins/frontend-slides/",
  "scripts/",
  "SKILL.md",
  "STYLE_PRESETS.md",
  "animation-patterns.md",
  "html-template.md",
  "viewport-base.css",
];

const DIRS = [
  { name: "templates", note: "34 套风格 · 每套 design.md + preview.md" },
  { name: "scripts", note: "PPT 抽取 · PDF 导出" },
  { name: "plugins", note: "插件入口" },
];

/** 04 · 项目结构树（tree） */
export default function Tree({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">装完拆开看 · 顶层就四样</span>
          <span className="g-spacer" />
          <span className="g-mono">4 个目录 / 8 个文件</span>
        </div>

        <div className="band-main">
          <div className="tr-top">
            <div className="tr-folder">
              <FolderTree items={TOP_ROWS} activeIndex={4} />
            </div>

            <div className="tr-four">
              <div className="tr-four-row is-on">
                <span className="k">主说明书</span>
                <span className="v">SKILL.md</span>
              </div>
              <div className="tr-four-row">
                <span className="k">保守样式</span>
                <span className="v">12 套</span>
              </div>
              <div className="tr-four-row">
                <span className="k">动效表</span>
                <span className="v">animation</span>
              </div>
              <div className="tr-four-row">
                <span className="k">骨架</span>
                <span className="v">html-template</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            4 个目录 + 8 个文件 · <strong>12 套内置预设 + 34 套大胆模板</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">还有三个目录值得翻</span>
        <span className="g-spacer" />
        <span className="g-mono">bold-template-pack/templates</span>
      </div>

      <div className="band-main">
        <div className="tr-vert">
          <div className="g-window tr-win2">
            <div className="g-winbar">
              <i />
              <i />
              <i />
              <span>templates/ · 34 个风格文件夹</span>
            </div>
            <img
              className="g-shot tr-templates"
              src={templatesShot}
              alt="github.com 的 bold-template-pack/templates 目录页：8-bit-orbit / biennale-yellow / block-frame / blue-professional / bold-poster / broadside / capsule / cartesian / cobalt-grid / coral / creative-mode / daisy-days / editorial-forest 等风格文件夹"
            />
          </div>

          <div className="tr-dir-row">
            {DIRS.map((d, i) => (
              <div key={d.name} className={`tr-dir${i === 0 ? " is-on" : ""}`}>
                <span className="n">{d.name}</span>
                <span className="t">{d.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          每套风格 = <strong>design.md（完整规范）+ preview.md（一张预览卡）</strong>
        </p>
      </div>
    </div>
  );
}
