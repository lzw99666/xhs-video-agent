import type { ChapterStepProps } from "../../registry/types";
import { FolderTree } from "../../components/viz";
import repoTop from "../../assets/repo-top.png";
import skillDirTop from "../../assets/skilldir-top.png";
import runjsTop from "../../assets/runjs-top.png";
import "../chapters.css";

/**
 * 04 · tree（2 拍）
 *   1 33 个文件：真实仓库页 + 技能目录缩略带 + 数字列
 *   2 四样各一件事：FolderTree 四行 + run.js 真截窄条
 */
export default function TreeChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pw-scene stage-3band">
        <div className="band-top pw-top">
          <div className="pw-kicker">三十三个文件</div>
          <h2 className="pw-h2">
            真正干活的 <em>只有四样</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="pw-fill pw-tree1">
            <div className="pw-frame pw-frame-repo">
              <img src={repoTop} alt="仓库页实截" />
            </div>
            <div className="pw-frame pw-frame-strip">
              <img src={skillDirTop} alt="技能目录实截" />
            </div>
            <div className="pw-nums">
              <div>
                <b>33</b>
                <span>项文件</span>
              </div>
              <div>
                <b>9</b>
                <span>skills/</span>
              </div>
              <div>
                <b>7</b>
                <span>tests/</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot pw-foot">
          <p>
            <span className="pw-dot" />
            3.4k star · MIT · 26 commits · 最新 release v5.0.0
          </p>
          <span className="pw-src">github.com/lackeyjb/playwright-skill · 2026-12-08 实截</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">四样 · 各自一件事</div>
        <h2 className="pw-h2">
          说明 · 执行器 · 手册 · <em>小工具</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-tree2">
          <FolderTree
            items={[
              "SKILL.md · 215 行",
              "run.js · 96 行",
              "API_REFERENCE.md · 16.5 KB",
              "lib/helpers.js · 一组小工具",
            ]}
            activeIndex={1}
          />
          <div className="pw-frame pw-frame-run">
            <img src={runjsTop} alt="run.js 页面实截" />
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          手册要用才读 · 小工具管截图、关弹窗、找端口
        </p>
        <span className="pw-src">目录与行数：仓库 tree + 各文件页读数 · 2026-12-08</span>
      </div>
    </div>
  );
}
