import { BarChart, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Myth.css";

export default function MythChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="tk-myth stage-3band">
        <div className="band-top">
          <div className="kicker">反直觉</div>
          <h2 className="tk-yh">
            温度 0，也<em>不保证</em>一样
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="tk-paper">
            <figure className="tk-abs">
              <img src="/assets/arxiv-abs.png" alt="arXiv 2308.02828 摘要：829 道编程题，两次请求零相同输出的比例 75.76%、51.00%、47.56%" />
              <figcaption className="label-mono">arXiv:2308.02828 · 2023 · 摘要原文</figcaption>
            </figure>
            <div className="tk-bars3">
              <BarChart
                bars={[
                  { label: "CodeContests", value: 75.76 },
                  { label: "APPS", value: 51.0 },
                  { label: "HumanEval", value: 47.56 },
                ]}
                activeIndex={0}
              />
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">829 道编程题 · 两次请求「零相同输出」的比例（%）</span>
        </div>
      </div>
    );
  }

  return (
    <div className="tk-myth stage-3band">
      <div className="band-top">
        <div className="kicker">根因</div>
        <h2 className="tk-yh">浮点 + 批处理，两个都在抖</h2>
      </div>
      <div className="band-main viz-fill">
        <div className="tk-split2">
          <div className="tk-term">
            <Terminal
              title="python"
              lines={["(0.1 + 1e20) - 1e20  →  0", "0.1 + (1e20 - 1e20)  →  0.1"]}
            />
            <div className="tk-note">浮点加法不满足结合律：先加谁，结果差一点</div>
          </div>
          <div className="tk-batch">
            <div className="tk-batch-col">
              <div className="tk-batch-k">你一个人算</div>
              <div className="tk-batch-v">…Queens, New York</div>
            </div>
            <div className="tk-batch-col tk-batch-col--on">
              <div className="tk-batch-k">和 63 个请求一起算</div>
              <div className="tk-batch-v">…New York City</div>
            </div>
            <div className="tk-batch-note">同一请求，只改了旁边有多少人</div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">批大小（batch size）改变结果 · Thinking Machines 2025</span>
      </div>
    </div>
  );
}
