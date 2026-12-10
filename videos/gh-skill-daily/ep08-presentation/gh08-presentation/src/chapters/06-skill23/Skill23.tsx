import type { ChapterStepProps } from "../../registry/types";
import { CardGrid } from "../../components/viz";
import skillShot from "../../assets/skill-principles.png";
import "./skill23.css";

/** 06 · 技能②③ · 不塌 · 能转换（skill23） */
export default function Skill23({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">还有一条排版硬规矩</span>
          <span className="g-spacer" />
          <span className="g-mono">Fixed 16:9 · NON-NEGOTIABLE</span>
        </div>

        <div className="band-main">
          <div className="g-split s2-split">
            <div className="g-col s2-demo">
              <div className="g-phone">
                <div className="g-phone-stage">
                  <span className="bar">黑边</span>
                  <i />
                  <i style={{ width: "86%" }} />
                  <i style={{ width: "62%" }} />
                  <span className="bar">黑边</span>
                </div>
              </div>
              <div className="s2-tags">
                <span className="g-pill is-on">1920 × 1080</span>
                <span className="g-pill is-off">整块缩放</span>
                <span className="g-pill is-off">不重排</span>
              </div>
            </div>

            <div className="g-col s2-shot">
              <div className="g-window">
                <div className="g-winbar">
                  <i />
                  <i />
                  <i />
                  <span>SKILL.md · 原则 5</span>
                </div>
                <img
                  className="g-shot"
                  src={skillShot}
                  alt="SKILL.md 核心原则第 5 条 Fixed 16:9 Stage：每份 deck 用 1920×1080 画布整块缩放，不为手机重排内容"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            手机上就是加黑边 · <strong>字不挤成两行</strong> · 原文 “must not re-layout”
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">那手上已有的 PPT 呢</span>
        <span className="g-spacer" />
        <span className="g-mono">extract-pptx.py</span>
      </div>

      <div className="band-main">
        <div className="s2-vert">
          <div className="s2-grid">
            <CardGrid
              items={["抽出原文", "图片与备注", "你确认", "套新皮"]}
              cols={2}
              activeIndex={3}
            />
          </div>

          <div className="s2-density-row">
            <div className="s2-density-block">
              <span className="h">讲演型 · 低密度</span>
              <div className="s2-bar">
                <i style={{ width: "22%" }} />
              </div>
              <span className="t">一页一个观点 · 1–3 条</span>
            </div>
            <div className="s2-density-block">
              <span className="h">阅读型 · 高密度</span>
              <div className="s2-bar">
                <i style={{ width: "78%" }} />
              </div>
              <span className="t">一页 4–8 条 · 4–6 张卡</span>
            </div>
          </div>

          <p className="g-foot-note s2-ask">
            开工前它先问一句：这是讲的稿，还是给人读的稿。
          </p>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          抽出原文 / 图片 / 备注 → 确认 → 重排 · <strong>密度两档由你选</strong>
        </p>
      </div>
    </div>
  );
}
