import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 03 · install（1 拍）
 *   两条命令 + 三个 AI 工具 chip（自绘终端；viz 的 Terminal 在深色主题会反成白底）
 */
export default function InstallChapter({ step }: ChapterStepProps) {
  void step;
  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">装上 · 两步</div>
        <h2 className="pw-h2">
          两条命令 · <em>浏览器它自己装</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-install">
          <div className="pw-term">
            <div className="pw-term-bar">
              <i />
              <i />
              <i />
              <span>zsh · playwright-skill</span>
            </div>
            <div className="pw-term-body">
              <p className="pw-cmd pw-cmd1">
                <b>$</b> npx skills add lackeyjb/playwright-skill
              </p>
              <p className="pw-cmd pw-cmd2">
                <b>$</b> npm run setup
              </p>
              <p className="pw-cmd pw-cmd3">
                <b>$</b> node -v
                <span className="pw-need">≥ 20</span>
              </p>
              <p className="pw-out">
                <span className="pw-okmark">✓</span> chromium installed · ready
              </p>
            </div>
          </div>

          <div className="pw-agents">
            <span className="pw-agents-label">装进你的 AI 工具</span>
            <div className="pw-agent-list">
              <b>Claude Code</b>
              <b>Cursor</b>
              <b>Codex</b>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          第二步不能省 · setup 才把 Playwright 和 Chromium 下下来
        </p>
        <span className="pw-src">README「Option 1」+ SKILL.md「Setup」· 2026-12-08 实读</span>
      </div>
    </div>
  );
}
