import type { ChapterStepProps } from "../../registry/types";
import { ChatBubbles } from "../../components/viz";
import skillShot from "../../assets/skill-principles.png";
import "./what.css";

/** 02 · 病根是平均值（what） */
export default function What({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">它不问你要什么风格</span>
          <span className="g-spacer" />
          <span className="g-mono">Show, don&rsquo;t tell</span>
        </div>

        <div className="band-main">
          <div className="wh-stage">
            <div className="wh-chat">
              <ChatBubbles
                activeIndex={-1}
                messages={[
                  { role: "user", text: "帮我做个汇报页，高级一点" },
                  { role: "ai", text: "好的，已生成" },
                ]}
              />
            </div>

            <div className="g-slides wh-slides">
              <div className="g-slide wh-slide">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                  <div className="g-slide-cols">
                    <span /> <span /> <span />
                  </div>
                </div>
                <div className="g-slide-tag">保守</div>
              </div>
              <div className="g-slide is-pick wh-slide">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                  <div className="g-slide-cols">
                    <span /> <span /> <span />
                  </div>
                </div>
                <div className="g-slide-tag">大胆</div>
              </div>
              <div className="g-slide wh-slide">
                <div className="g-slide-bar" />
                <div className="g-slide-body">
                  <div className="g-slide-title" />
                  <div className="g-slide-line" />
                  <div className="g-slide-line" />
                  <div className="g-slide-cols">
                    <span /> <span /> <span />
                  </div>
                </div>
                <div className="g-slide-tag">野路子</div>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            三张首页 · <strong>你指一张</strong> · 不是从三个近似项里挑
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">只读你选中的那一份</span>
        <span className="g-spacer" />
        <span className="g-mono">Progressive Disclosure · 原则 #4</span>
      </div>

      <div className="band-main">
        <div className="wh-vert">
          <div className="wh-drawers">
            <div className="wh-drawer">
              <span className="wh-drawer-tag">1 · 索引</span>
              <div className="wh-drawer-body">
                <i /> <i /> <i /> <i />
              </div>
            </div>
            <div className="wh-drawer">
              <span className="wh-drawer-tag">2 · 预览卡</span>
              <div className="wh-drawer-body">
                <i />
              </div>
            </div>
            <div className="wh-drawer is-open">
              <span className="wh-drawer-tag">3 · 完整 design.md</span>
              <div className="wh-drawer-body">
                <i /> <i /> <i /> <i /> <i /> <i />
              </div>
            </div>
          </div>

          <div className="g-window wh-win">
              <div className="g-winbar">
                <i />
                <i />
                <i />
                <span>SKILL.md · Core Principles</span>
              </div>
              <img
                className="g-shot"
                src={skillShot}
                alt="SKILL.md 渲染页：核心原则第 4 条 Progressive Disclosure，说明先读轻量索引、选中后才读完整 design.md"
              />
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          用到哪份翻哪份 · <strong>上下文不塞满，才不跑偏</strong> · 原文 “exactly one”
        </p>
      </div>
    </div>
  );
}
