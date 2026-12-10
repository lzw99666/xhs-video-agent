import { TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 03 · install（1 拍）
 *   自绘深色终端三行 + zip 卡 + 客户端 chip（Terminal viz 在深色主题
 *   会把底色反成白，所以终端用 HTML 画，见 viz README 的坑）
 */
export default function InstallChapter({ step }: ChapterStepProps) {
  if (step !== 0) return null;
  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">安装 · 三步</div>
        <h2 className="gh-h2">
          三条命令 · 得到一个 <em>zip</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-install">
          <div className="gh-term">
            <div className="gh-term-bar">
              <i />
              <i />
              <i />
              <span>~/docs</span>
            </div>
            <div className="gh-term-body">
              <div className="gh-term-dim">
                <b>$</b> skill-seekers --version
              </div>
              <div className="gh-term-out">3.11.0</div>
              <div style={{ height: 18 }} />
              <div>
                <b>$</b> pip install skill-seekers
              </div>
              <div>
                <b>$</b> skill-seekers create <em>&lt;源&gt;</em>
              </div>
              <div>
                <b>$</b> skill-seekers package output/x --target claude
              </div>
            </div>
          </div>

          <div className="gh-zip-row">
            <span className="gh-zip">output/x-claude.zip</span>
            <span className="gh-arrow">→</span>
            <span className="gh-sub" style={{ margin: 0 }}>装进客户端就能用</span>
          </div>

          <div style={{ height: 150 }}>
            <TimelineRail
              ticks={["pip install", "create 建库", "package 打包"]}
              activeIndex={2}
            />
          </div>
          <div className="gh-chips">
            <span className="gh-chip on">Claude Code</span>
            <span className="gh-chip on">Cursor</span>
            <span className="gh-chip">Copilot</span>
            <span className="gh-chip">Cline</span>
            <span className="gh-chip">Windsurf</span>
            <span className="gh-chip">+14</span>
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          一共支持 19 种客户端 · 不用为每个工具重新抓一遍
        </p>
        <span className="gh-src">README · Installation / Installing to AI agents · 2026-12-05</span>
      </div>
    </div>
  );
}
