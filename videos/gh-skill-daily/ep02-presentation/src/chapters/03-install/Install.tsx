import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function InstallChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">Claude Code · 终端</span>
          </div>
          <div className="gh-body">
            <div className="kicker">装只要一行命令</div>
            <div className="gh-term">
              <span className="pr">$ </span>
              <span className="cmd">claude plugin install <span className="c">mattpocock-skills@claude-plugins-official</span></span>
            </div>
            <p className="gh-note">它是个 <b>插件</b>，装完<b>默认自更新</b>，不像手抄提示词会过期。</p>
          </div>
        </div>
        <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  if (step === 1) {
    const agents = ["Cursor", "Codex", "Copilot", "Gemini", "OpenCode", "Devin", "Windsurf", "Pi"];
    return (
      <div className="gh-scene">
        <div className="kicker">不止 Claude</div>
        <h1 className="hero" style={{ fontSize: 48 }}>这些也都能装</h1>
        <div className="gh-grid c2" style={{ marginTop: 26 }}>
          {agents.map((a, i) => (
            <div className="gh-card" key={a} style={{ fontSize: 26 }}>
              <MaskReveal show delay={i * 120} duration={500}>
                <span className="mono" style={{ color: "var(--accent)" }}>▸ </span>{a}
              </MaskReveal>
            </div>
          ))}
        </div>
        <p className="gh-note">通用法：<b>npx skills@latest add mattpocock/skills -a &lt;agent&gt;</b></p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="gh-scene gh-center">
        <div className="kicker">装完跑一次</div>
        <div className="gh-term" style={{ fontSize: 28 }}>
          <span className="pr">$ </span>
          <span className="cmd">/setup-matt-pocock-skills</span>
        </div>
        <p className="sub" style={{ marginTop: 22 }}>每个仓库跑一次，把技能接进你的工作流。</p>
      </div>
    );
  }

  // step 3
  return (
    <div className="gh-scene">
      <div className="kicker">setup 会问你三件事</div>
      <div className="gh-list" style={{ marginTop: 26 }}>
        <div className="gh-item"><span className="mark">1</span> 用哪个 issue 跟踪器？（GitHub / GitLab / 本地文件）</div>
        <div className="gh-item"><span className="mark">2</span> 划分 ticket 时打什么标签？</div>
        <div className="gh-item"><span className="mark">3</span> 生成的文档存到哪？</div>
      </div>
      <p className="gh-note">问完，技能就<b>调成你的习惯</b>了。</p>
      <div className="gh-foot"><span>Skill 日报 · 第 2 期</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
