import type { ChapterStepProps } from "../../registry/types";
import { ChatBubbles } from "../../components/viz";
import arch from "../../assets/archify-dark.png";

/** 01 · 痛点：画图是最费劲那步 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">SKILL 日报 · 第 3 期</span>
          <span className="g-spacer" />
          <span className="g-mono">tt-a1i/archify</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-window">
              <div className="g-winbar">
                <i />
                <i />
                <i />
                <span>archify · architecture</span>
              </div>
              <img className="g-shot" src={arch} style={{ height: 660 }} alt="archify 生成的深色架构图" />
            </div>
            <h1 className="g-title-xl">
              一句话，
              <br />
              画完一张架构图
            </h1>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            接手别人的代码库，最费劲的<strong>不是读代码</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">拖框 · 连线 · 对齐</span>
        <span className="g-spacer" />
        <span className="g-mono">体力活</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 620 }}>
            <div className="viz-fill">
              <ChatBubbles
                messages={[
                  { role: "user", text: "浏览器调接口，接口查缓存" },
                  { role: "ai", text: "生成：一张能点的图" },
                ]}
                activeIndex={-1}
              />
            </div>
          </div>
          <div className="g-wire g-wire-off">
            <div className="g-wf-box">?</div>
            <div className="g-wf-line" />
            <div className="g-wf-box">?</div>
            <div className="g-wf-line" />
            <div className="g-wf-box">?</div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">慢的全是体力活 · 现在换成一句话</p>
      </div>
    </div>
  );
}
