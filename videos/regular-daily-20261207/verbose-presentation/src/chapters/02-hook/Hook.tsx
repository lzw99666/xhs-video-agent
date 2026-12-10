import { BarChart, ChatBubbles } from "../../components/viz";
import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="hk scene stage-3band">
        <div className="band-top hk-top">
          <div className="kicker">你要 50 字 · 它交 300 字</div>
          <h1 className="hk-h1">
            <MaskReveal show duration={700}>
              <span>要 50 字</span>
            </MaskReveal>
            <MaskReveal show delay={260} duration={700}>
              <span className="hk-h1-em">给 300 字</span>
            </MaskReveal>
          </h1>
          <p className="hk-sub">你删了三遍，它一次比一次长</p>
        </div>

        <div className="band-main hk-main">
          <div className="hk-chart">
            <BarChart bars={[{ label: "你要的", value: 50 }, { label: "它交的", value: 300 }]} activeIndex={1} />
          </div>
          <div className="hk-note">
            <span className="hk-note-num">250 字</span>
            <span className="hk-note-txt">是它自己加的，你删了三遍</span>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">小红书简介 · 要求 50 字 · 第一次交 300 · 删到 100 再问，回 280</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hk scene stage-3band">
      <div className="band-top hk-top">
        <div className="kicker">加了「简短点」之后</div>
        <h2 className="hk-h2">
          它<span className="hk-h2-em">答得更长了</span>
        </h2>
      </div>

      <div className="band-main hk-main">
        <div className="hk-chat">
          <ChatBubbles
            activeIndex={-1}
            messages={[
              { role: "user", text: "写条 50 字简介" },
              { role: "ai", text: "300 字 · 三段式" },
              { role: "user", text: "简短点" },
              { role: "ai", text: "更长了 · 还分小标题" },
            ]}
          />
        </div>
      </div>

      <div className="band-foot">
        <p className="hk-foot">不是你不会提问。是它被教成这样。多出来的字，最后都是你在删。</p>
      </div>
    </div>
  );
}
