import { DocStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import whyShot from "../../assets/why.png";
import "../chapters.css";

/**
 * 05 · skill1（2 拍）
 *   1 抓代码不是复制粘贴：三条处理链（拆结构 → 认函数类 → 抄测试用例）
 *   2 质量分：资料堆 + 四条评分（线卡在 7）+ 真实 README 卖点条
 */
export default function Skill1Chapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene stage-3band">
        <div className="band-top gh-top">
          <div className="gh-kicker">抓取原理 · C3.x 管线</div>
          <h2 className="gh-h2">
            不是复制粘贴 · 它真的<em>读代码</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="gh-flow-wrap">
            <PipelineFlow
              steps={["把代码拆成结构", "认出函数和类", "把测试抄成用法示例"]}
              activeIndex={2}
            />
            <div className="gh-chips">
              <span className="gh-chip">单例</span>
              <span className="gh-chip">工厂</span>
              <span className="gh-chip">观察者</span>
              <span className="gh-chip">+7 种设计模式</span>
              <span className="gh-chip">9 种语言</span>
            </div>
          </div>
        </div>

        <div className="band-foot gh-foot">
          <p>
            <span className="gh-dot" />
            代码走结构分析 · 文档走正文 · issue 和 PR 当社区那一流
          </p>
          <span className="gh-src">README · GitHub &amp; codebase analysis (C3.x) · 2026-12-05</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">质量分 · 自己定线</div>
        <h2 className="gh-h2">
          抓完先打分 · 低于 7 分<em>别拿去用</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-score">
          <div style={{ display: "grid", gridTemplateColumns: "0.62fr 1.38fr", gap: 14, alignItems: "center" }}>
            <div style={{ height: 300 }}>
              <DocStack label="抓下来的资料" />
            </div>
            <div className="gh-score-list">
              <div className="gh-score-row">
                <span>docs 站</span>
                <div className="gh-bar">
                  <i style={{ width: "86%" }} />
                </div>
                <b>8.6</b>
              </div>
              <div className="gh-score-row">
                <span>GitHub</span>
                <div className="gh-bar">
                  <i style={{ width: "79%" }} />
                </div>
                <b>7.9</b>
              </div>
              <div className="gh-score-row">
                <span>PDF</span>
                <div className="gh-bar">
                  <i style={{ width: "72%" }} />
                </div>
                <b>7.2</b>
              </div>
              <div className="gh-score-row">
                <span>抓歪的</span>
                <div className="gh-bar fail">
                  <i style={{ width: "54%" }} />
                </div>
                <b style={{ color: "var(--neg)" }}>5.4</b>
              </div>
            </div>
          </div>
          <div className="gh-note">
            分值满分 10 · <b>红色 = 低于线 7</b> · 线是 --threshold 参数，不是默认值
          </div>
          <div className="gh-why">
            <img src={whyShot} alt="README Why it matters" />
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          skill-seekers quality output/x --threshold 7 · 线是参数，不是魔法阈值
        </p>
        <span className="gh-src">README · Quality, sync &amp; scale · 评分为示意，线按 README 示例取 7</span>
      </div>
    </div>
  );
}
