import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 05 · 技能①：一套设计系统 */
export default function Skill1({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">第一类</span>
          <span className="g-kicker">出设计系统</span>
          <span className="g-spacer" />
          <span className="g-mono">design-system</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-title-md">一句产品描述，换回一整套参数</div>
            <div className="g-spec">
              <div className="g-spec-row">
                <span className="k">结构</span>
                <span className="v">首屏 + 用户评价</span>
              </div>
              <div className="g-spec-row">
                <span className="k">风格</span>
                <span className="v">Soft UI · 软阴影</span>
              </div>
              <div className="g-spec-row">
                <span className="k">配色</span>
                <div className="g-swatches">
                  {/* 色值来自仓库 README 的 v2 示例输出，属数据而非主题色 */}
                  <span className="g-sw">
                    <i style={{ background: "#E8B4B8" }} />
                    <em>#E8B4B8</em>
                  </span>
                  <span className="g-sw">
                    <i style={{ background: "#A8D5BA" }} />
                    <em>#A8D5BA</em>
                  </span>
                  <span className="g-sw">
                    <i style={{ background: "#D4AF37" }} />
                    <em>#D4AF37</em>
                  </span>
                </div>
              </div>
              <div className="g-spec-row">
                <span className="k">字体</span>
                <span className="v">Cormorant + Montserrat</span>
              </div>
              <div className="g-spec-row">
                <span className="k">效果</span>
                <span className="v">软阴影 + 克制过渡</span>
              </div>
            </div>
            <div className="g-chips">
              <span className="g-chip on">美容 SPA</span>
              <span className="g-chip">银行</span>
              <span className="g-chip">后台</span>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            示例：美容 SPA · <strong>色值与字体取自仓库 README</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">最有用的是最下面那段</span>
        <span className="g-spacer" />
        <span className="g-mono">avoid</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 780 }}>
            <div className="viz-fill">
              <ListStack
                items={[
                  { label: "深色模式", value: "看场景才用" },
                  { label: "霓虹色", value: "刺眼、不专业" },
                  { label: "AI 紫粉渐变", value: "一眼看出是 AI" },
                ]}
                activeIndex={2}
              />
            </div>
          </div>
          <div className="g-chips">
            <span className="g-chip">银行</span>
            <span className="g-chip">诊所</span>
            <span className="g-chip">律所</span>
            <span className="g-chip on">各有专属禁区</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          它把这些直接写进<strong>「别做」</strong>，不是等你踩坑
        </p>
      </div>
    </div>
  );
}
