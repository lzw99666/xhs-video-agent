import type { ChapterStepProps } from "../../registry/types";
import { DocStack } from "../../components/viz";
import "./install.css";

/** 03 · 怎么装（install） */
export default function Install(_props: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">装它不难 · 两行命令</span>
        <span className="g-spacer" />
        <span className="g-mono">Claude Code</span>
      </div>

      <div className="band-main">
        <div className="in-vert">
          <div className="g-cmd-box in-cmdbox">
            <div className="in-cmd-line">
              <span className="in-prompt">$</span>
              <span className="g-cmd">
                /plugin marketplace add <span>frontend-slides</span>
              </span>
            </div>
            <div className="in-cmd-line">
              <span className="in-prompt">$</span>
              <span className="g-cmd">
                /plugin install <span>frontend-slides</span>
              </span>
            </div>
          </div>

          <div className="in-row">
            <div className="in-file">
              <DocStack label="一个文件" />
            </div>

            <div className="g-col in-right">
              <div className="g-pill-row in-pills">
                <span className="g-pill is-on">单文件 HTML</span>
                <span className="g-pill is-off">无 npm</span>
                <span className="g-pill is-off">无构建</span>
              </div>
              <p className="g-foot-note in-note">
                双击就能放映
                <br />
                发给别人也只要传这一个文件
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          产出是<strong>一个 HTML 文件</strong> · CSS / JS 全内联 · 不装环境
        </p>
      </div>
    </div>
  );
}
