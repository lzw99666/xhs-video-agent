import { ListStack, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Close.css";

export default function CloseChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cl scene stage-3band">
        <div className="band-top cl-top">
          <div className="kicker">但有些活，不能压</div>
          <h2 className="cl-h2">
            硬压字数，<span className="cl-warn">会漏步</span>
          </h2>
        </div>

        <div className="band-main cl-main">
          <div className="cl-list">
            <ListStack
              activeIndex={2}
              items={[
                { label: "要步骤的活", value: "压了会省掉条件" },
                { label: "要代码的活", value: "压了跑不起来" },
                { label: "要清单的活", value: "压了会少项" },
              ]}
            />
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">该长的时候让它长 —— 只在「该短」的活上递尺子</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cl scene stage-3band">
      <div className="band-top cl-top">
        <div className="kicker">它不是听不懂「短」</div>
        <h2 className="cl-h2">
          尺子只量长短，<span className="cl-em">不量你要多少</span>
        </h2>
      </div>

      <div className="band-main cl-main">
        <div className="cl-rule">
          <div className="cl-rule-head">下次先递这四个字</div>
          <div className="cl-rule-track">
            {[0, 50, 100, 150, 200, 250, 300].map((v, i) => (
              <span key={v} className={"cl-tick" + (v === 50 ? " cl-tick--hit" : "")} style={{ left: `${(i / 6) * 100}%` }}>
                <em>{v}</em>
              </span>
            ))}
          </div>
        </div>
        <div className="cl-word">「50 字以内」</div>
        <div className="cl-mag">
          <Magnifier label="50" />
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">把「50 字以内，只输出正文」复制过去，今天就用一次</span>
      </div>
    </div>
  );
}
