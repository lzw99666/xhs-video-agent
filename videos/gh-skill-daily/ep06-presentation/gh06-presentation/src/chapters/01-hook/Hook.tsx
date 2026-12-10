import type { ChapterStepProps } from "../../registry/types";
import { BrowserWindow, Magnifier } from "../../components/viz";
import repoShot from "../../assets/repo.png";

/** 01 · 挑错 —— 首帧即封面 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">SKILL 日报 · 第 6 期</span>
          <span className="g-spacer" />
          <span className="g-mono">claude-seo</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <h1 className="g-title-xl">
              AI 做完的页面
              <br />
              <span className="g-accent">搜不到</span>
            </h1>
            <div style={{ position: "relative", width: "88%", margin: "0 auto", aspectRatio: "1.125" }}>
              <div className="viz-fill">
                <BrowserWindow url="your-site.com" highlight={0} />
              </div>
              <div
                style={{
                  position: "absolute",
                  right: -40,
                  bottom: -30,
                  width: 250,
                  height: 250,
                  background: "var(--shell)",
                  borderRadius: "50%",
                }}
              >
                <Magnifier label="0 条" />
              </div>
            </div>
            <div className="g-chips" style={{ justifyContent: "center" }}>
              <span className="g-chip">人看：写得挺好</span>
              <span className="g-chip">搜索：一条没有</span>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">上线三周 · 后台零点击 · 多数人第一反应是「我写得不好」</p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">叫 claude-seo · 29 项检查</span>
        <span className="g-spacer" />
        <span className="g-mono">AgriciDaniel / claude-seo</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-box">
            <img
              src={repoShot}
              alt="github.com/AgriciDaniel/claude-seo 仓库页：Star 33.7k、Fork 4.1k、MIT、顶层含 agents / skills / tests / scripts / extensions 等目录"
              style={{ width: "100%", display: "block" }}
            />
          </div>
          <div className="g-two" style={{ gap: 18 }}>
            <div className="g-data-row" style={{ borderTop: "1px solid var(--rule)" }}>
              <span className="k">STAR</span>
              <span className="v hi">33,743</span>
            </div>
            <div className="g-data-row" style={{ borderTop: "1px solid var(--rule)" }}>
              <span className="k">18 天</span>
              <span className="v">+4,846</span>
            </div>
          </div>
          <div className="g-chips">
            <span className="g-chip on">29 个技能</span>
            <span className="g-chip on">20 个专家 agent</span>
            <span className="g-chip">MIT · 今天还在改</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          github.com 仓库页 · <strong>2026-12-01 实截</strong> · 633 个文件 · 最后一次 push 今天
        </p>
      </div>
    </div>
  );
}
