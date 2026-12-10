import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 08 · 数据与动作 */
export default function Verdict({ step }: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="badge-mono is-accent">SKILL 日报 · 第 3 期</span>
        <span className="g-spacer" />
        <span className="g-mono">tt-a1i/archify</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "100%", height: 480 }}>
            <div className="viz-fill">
              <ListStack
                items={[
                  { label: "94,218 ★", value: "今日 +12,362" },
                  { label: "Apache-2.0", value: "JavaScript" },
                  { label: "v3.2.0", value: "130K+ 安装" },
                  { label: "1189 文件", value: "15 顶层目录" },
                ]}
                activeIndex={step === 0 ? 0 : 0}
              />
            </div>
          </div>
          <div className="g-cta">
            把 archify
            <br />
            丢给你的 AI
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">画歪的地方，就是它没看懂的地方</p>
      </div>
    </div>
  );
}
