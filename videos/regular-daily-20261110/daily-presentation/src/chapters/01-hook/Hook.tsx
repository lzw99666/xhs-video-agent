import { ChatBubbles, BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./hook.css";

/**
 * 01 · 第二十轮，贵了二十份（2 步）
 * step 0 = 首帧 = 封面：一叠从 1 层叠到 20 层的对话气泡 + 大标题
 * step 1 = 你只打了一遍：第 1 轮 1 份 vs 第 20 轮 20 份
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="h10 stage-3band">
        <div className="band-top h10-top">
          <div className="h10-kick">同一段对话 · 同一句追问</div>
          <h1 className="h10-h1">
            聊到第 20 轮，
            <br />
            它贵了<em>20 倍</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="h10-wrap">
            <div className="h10-viz viz-fill">
              <ChatBubbles
                messages={[{ role: "user" }, { role: "ai" }, { role: "user" }, { role: "ai" }]}
                activeIndex={3}
              />
            </div>
            <div className="h10-badge">
              <span className="h10-badge-n hero-num">×20</span>
              <span className="h10-badge-t">第 20 轮<br />要重发 20 份</span>
            </div>
          </div>
        </div>

        <div className="band-foot h10-foot">
          <span>第 1 轮付 1 份 · 第 20 轮付 20 份</span>
          <span className="h10-src">结构示意 · 非实测</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h10 stage-3band">
      <div className="band-top h10-top">
        <div className="h10-kick">你只打了一遍</div>
        <h2 className="h10-h2">
          它每一轮都要<em>重读一遍</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <BarChart
            bars={[
              { label: "第 1 轮", value: 1 },
              { label: "第 20 轮", value: 20 },
            ]}
            activeIndex={1}
          />
        </div>
      </div>

      <div className="band-foot h10-foot">
        <span>Anthropic 官方：每个请求都包含到那一刻为止的整段对话</span>
        <span className="h10-src">claude.com · 2026-08-14</span>
      </div>
    </div>
  );
}
