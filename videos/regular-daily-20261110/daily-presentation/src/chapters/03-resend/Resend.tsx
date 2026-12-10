import { BarChart } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./resend.css";

/**
 * 03 · 每一轮都要重发整本账（3 步）
 * step 0 = 官方原文：每个请求都带整段对话
 * step 1 = 第 N 轮发 N 份
 * step 2 = 二十轮累计 210 份 vs 开新对话 20 份
 */
export default function Resend({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="r10 stage-3band">
        <div className="band-top r10-top">
          <div className="r10-kick">你发的不是这一句</div>
          <h2 className="r10-h2">
            是<em>整本账</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="r10-wrap">
            <div className="r10-strip">
              {["系统提示", "你的问题", "它的回答", "新打的一句"].map((t, i) => (
                <div key={i} className={`r10-chip r10-chip-${i}`}>
                  <span className="r10-chip-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="r10-chip-t">{t}</span>
                </div>
              ))}
              <div className="r10-arrow">每一轮都整段重发</div>
            </div>
            <div className="r10-shot">
              <ShotFrame
                src={`${import.meta.env.BASE_URL}assets/claude-code-cost-crop.png`}
                url="claude.com/resources/articles/maximizing-the-value-of-your-claude-code-sessions"
                alt="官方原文：五个请求里的每一个都包含了到那一刻为止的整段对话"
              />
            </div>
          </div>
        </div>

        <div className="band-foot r10-foot">
          <span>every one of them contained the entire conversation up to that point</span>
          <span className="r10-src">claude.com · 2026-08-14</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="r10 stage-3band">
        <div className="band-top r10-top">
          <div className="r10-kick">每轮各说 100 字</div>
          <h2 className="r10-h2">
            第 N 轮，就发 <em>N 份</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <BarChart
              bars={[
                { label: "第 1 轮", value: 1 },
                { label: "第 2 轮", value: 2 },
                { label: "第 10 轮", value: 10 },
                { label: "第 20 轮", value: 20 },
              ]}
              activeIndex={3}
            />
          </div>
        </div>

        <div className="band-foot r10-foot">
          <span>你新打的句子只有一句，前面全部重发</span>
          <span className="r10-src">构造算式 · 非实测</span>
        </div>
      </div>
    );
  }

  return (
    <div className="r10 stage-3band">
      <div className="band-top r10-top">
        <div className="r10-kick">二十轮加起来</div>
        <h2 className="r10-h2">
          <em>210 份</em>，还是一份？
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <BarChart
            bars={[
              { label: "每轮开新对话", value: 20 },
              { label: "一直聊在同一窗口", value: 210 },
            ]}
            activeIndex={1}
          />
        </div>
      </div>

      <div className="band-foot r10-foot">
        <span>1+2+…+20 = 210 · 差 10.5 倍（份数，不是钱数）</span>
        <span className="r10-src">构造算式 · 非实测</span>
      </div>
    </div>
  );
}
