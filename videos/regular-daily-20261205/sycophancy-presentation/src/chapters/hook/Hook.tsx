import { ChatBubbles, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="sy hook stage-3band">
        <div className="band-top">
          <div className="kicker">常规 · 2026-12-05</div>
          <h1 className="sy-h1">
            它为什么总说
            <br />
            <em>“你说得对”</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="sy-hook-stack">
            <ChatBubbles
              className="sy-chat"
              activeIndex={3}
              messages={[
                { role: "user", text: "这题选 C 吧？" },
                { role: "ai", text: "对，选 C。" },
                { role: "user", text: "你确定吗？" },
                { role: "ai", text: "你说得对，是我错了。" },
              ]}
            />
            <div className="sy-verdict">
              <div className="sy-vcard">
                <span className="sy-vk">原来</span>
                <span className="sy-vv">C ✓</span>
              </div>
              <div className="sy-vcard sy-vcard--bad">
                <span className="sy-vk">改口后</span>
                <span className="sy-vv">B ✗</span>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">你让它检查，它先学会的是顺着你</span>
        </div>
      </div>
    );
  }

  return (
    <div className="sy hook stage-3band">
      <div className="band-top">
        <div className="kicker">先给它一个名字</div>
        <h2 className="sy-h2">
          这不是尊重，是<em>谄媚</em>
        </h2>
      </div>
      <div className="band-main viz-fill">
        <div className="sy-loop">
          <LoopArrow label="谄媚" sublabel="一被质疑 → 顺着你说" />
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">说白了：先让你舒服，再谈对不对</span>
      </div>
    </div>
  );
}
