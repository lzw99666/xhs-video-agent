import { FolderTree } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import repoHead from "../../assets/repo-head.png";
import "../chapters.css";

/**
 * 04 · tree（2 拍）
 *   1 真实仓库头（star / forks / commits / MIT）+ 四项数字
 *   2 项目结构树：FolderTree 通栏逐行 + 真实文件列表缩略角标
 */
export default function TreeChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cv-scene stage-3band">
        <div className="band-top cv-top">
          <div className="cv-kicker">项目结构树 · 216 项</div>
          <h2 className="cv-h2">
            二百一十六项
            <br />
            最多的是<em>宣传素材</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="cv-repo">
            <div className="cv-win">
              <div className="cv-win-bar">
                <i />
                <i />
                <i />
                <span className="cv-win-url">github.com/…/claude-real-video</span>
              </div>
              <div className="cv-win-body">
                <img src={repoHead} alt="claude-real-video 仓库页" />
              </div>
            </div>

            <div className="cv-nums">
              <div className="cv-numcard hero">
                <b>216</b>
                <span>项 · tree 全量</span>
              </div>
              <div className="cv-numcard">
                <b>93</b>
                <span>marketing</span>
              </div>
              <div className="cv-numcard">
                <b>52</b>
                <span>benchmark</span>
              </div>
              <div className="cv-numcard">
                <b>2.4k</b>
                <span>star · MIT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot cv-foot">
          <p>
            <span className="cv-dot" />
            近一半的项是宣传素材 · 说明它有产品形态，不是一份 README 加脚本
          </p>
          <span className="cv-src">github.com 实截 2,375 star / 212 forks / 136 commits · 2026-12-06</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">代码在 src · 十个文件一件事</div>
        <h2 className="cv-h2">
          一个文件<em>一件事</em>
        </h2>
      </div>

        <div className="band-main viz-fill">
          <FolderTree
            items={[
              "marketing          93",
              "benchmark          52",
              "src                14",
              "tests              14",
              "skills              5",
              "docs                4",
            ]}
            activeIndex={2}
          />
        </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          抽取、记忆、MCP、查看器各一个文件 · benchmark 五十二项是它自己的跑分
        </p>
        <span className="cv-src">git/trees HEAD?recursive=1 全量 216 项 · 2026-12-06</span>
      </div>
    </div>
  );
}
