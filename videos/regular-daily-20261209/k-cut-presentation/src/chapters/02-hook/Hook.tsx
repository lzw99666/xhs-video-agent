import { ChatBubbles } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Hook.css";

export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="hk scene stage-3band">
        <div className="band-top hk-top">
          <div className="hk-row">
            <div className="kicker">知识截止 · 2026</div>
            <div className="hk-date">
              <span className="hk-date-label">今天</span>
              <span className="hk-date-val">12 / 09</span>
            </div>
          </div>
          <h1 className="hk-h1">
            它报的是<span className="hk-em">五月的</span>
          </h1>
        </div>

        <div className="band-main hk-main">
          <div className="hk-chat-wrap">
            <ChatBubbles
              messages={[
                { role: "user", text: "最近有什么新模型？" },
                { role: "ai", text: "GPT-6.2 Astra，5 月 18 日发布" },
              ]}
              activeIndex={-1}
            />
            <div className="hk-gap">半年前</div>
          </div>
          <div className="hk-compare">
            <div className="hk-cmp">
              <span className="hk-cmp-k">它给的日期</span>
              <span className="hk-cmp-v">5 / 18</span>
            </div>
            <div className="hk-cmp-arrow">→</div>
            <div className="hk-cmp hk-cmp--now">
              <span className="hk-cmp-k">今天</span>
              <span className="hk-cmp-v">12 / 09</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">示意 · 模型名与日期取自官方文档</span>
        </div>
      </div>
    );
  }

  return (
    <div className="hk scene stage-3band">
      <div className="band-top hk-top">
        <div className="kicker">第二个现场</div>
        <h2 className="hk-h2">
          它记住的世界，<span className="hk-em">停在几个月前</span>
        </h2>
      </div>

      <div className="band-main hk-main">
        <div className="hk-chat-wrap hk-chat-wrap--four">
          <ChatBubbles
            messages={[
              { role: "user", text: "帮我总结这条昨天的新闻" },
              { role: "ai", text: "我无法访问这个链接" },
              { role: "user", text: "那你直接说说" },
              { role: "ai", text: "据报道，这项技术已经在推进" },
            ]}
            activeIndex={3}
          />
          <div className="hk-mem">凭记忆写的 · 没读过原文</div>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">没开联网时，它读不到链接内容</span>
      </div>
    </div>
  );
}
