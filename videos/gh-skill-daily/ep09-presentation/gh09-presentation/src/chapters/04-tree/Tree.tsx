import { FolderTree } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import docsDirs from "../../assets/docs-dirs.png";
import "../chapters.css";

/**
 * 04 · tree（2 拍）
 *   1 顶层结构：FolderTree（真实项数）+ 右侧真仓库文件列表缩略
 *   2 docs 目录页实截（17 子目录） + src / configs / tests 三张卡
 */
export default function TreeChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene stage-3band">
        <div className="band-top gh-top">
          <div className="gh-kicker">项目结构树 · 3,320 项</div>
          <h2 className="gh-h2">
            三千三百多项 · <em>docs 占七成</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="gh-tree-wrap">
            <FolderTree
              items={[
                "docs        2,245",
                "tests         384",
                "src           375",
                "ui            105",
                "examples       69",
                "configs        12",
                "helm           17",
                "distribution   17",
              ]}
              activeIndex={0}
            />
          </div>
        </div>

        <div className="band-foot gh-foot">
          <p>
            <span className="gh-dot" />
            文档本身就是这个仓库的主体 —— 它把读文档这件事做成了产品
          </p>
          <span className="gh-src">git/trees HEAD?recursive=1 · 全量 3,320 项 · 未截断 · 2026-12-05</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">拆开看 · 三个目录</div>
        <h2 className="gh-h2">
          src / configs / tests · 各自<em>干什么</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-docs-grid">
          <div className="gh-docs-img">
            <img src={docsDirs} alt="docs 目录页" />
          </div>
          <div className="gh-dir-cards">
            <div className="gh-dir-card2">
              <b>src</b>
              <span>抓取与打包的代码 · 16 个包</span>
            </div>
            <div className="gh-dir-card2">
              <b>configs</b>
              <span>12 份现成配置 · react / godot / unity…</span>
            </div>
            <div className="gh-dir-card2">
              <b>tests</b>
              <span>384 项 · 3,900+ 用例</span>
            </div>
            <div className="gh-dir-card2 gh-zh">
              <b>docs/zh-CN</b>
              <span>中文文档单独一个目录</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          docs 下 17 个子目录 · 中文文档不用机翻
        </p>
        <span className="gh-src">github.com/.../tree/development/docs 实截 · 2026-12-05</span>
      </div>
    </div>
  );
}
