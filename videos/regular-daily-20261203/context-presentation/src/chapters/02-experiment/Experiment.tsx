import { DocStack, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Experiment.css";

const CHIPS = Array.from({ length: 20 }, (_, i) => i);

export default function ExperimentChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ex-scene stage-3band">
        <div className="band-top">
          <div className="kicker">实验规模</div>
          <h2 className="ex-h2">
            20 篇文档，<em>1 篇</em>有答案
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="ex-split">
            <div className="ex-stack">
              <DocStack label="20 篇维基文档" />
            </div>
            <div className="ex-side">
              <div className="ex-chips">
                {CHIPS.map((i) => (
                  <span key={i} className={i === 6 ? "ex-chip ex-chip--on" : "ex-chip"} />
                ))}
              </div>
              <div className="ex-count">
                <span className="hero-num">1</span>
                <span className="ex-count-k">/ 20 篇藏着答案<br />其余 19 篇全是干扰</span>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">平均 3,000 token · token 就是模型读写的最小单位</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ex-scene stage-3band">
      <div className="band-top">
        <div className="kicker">还没到上限</div>
        <h2 className="ex-h2">
          连 4K 的窗口，<em>都没填满</em>
        </h2>
      </div>
      <div className="band-main viz-fill">
        <div className="ex-split ex-split--meter">
          <div className="ex-list">
            <ListStack
              items={[
                { label: "这 20 篇用掉", value: "2,946 token" },
                { label: "4K 窗口容量", value: "4,096 token" },
                { label: "还剩空位", value: "1,150 token" },
                { label: "它已经开始漏", value: "中间那段" },
              ]}
              activeIndex={3}
            />
          </div>
          <div className="ex-meter">
            <div className="ex-meter-track">
              <div className="ex-meter-fill" />
              <div className="ex-meter-cap">
                <span className="ex-meter-cap-k">4K 上限</span>
              </div>
              <div className="ex-meter-mark">
                <span className="ex-meter-mark-k">72%</span>
              </div>
            </div>
            <div className="ex-meter-note">一篇课程论文的长度</div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">所以不是超长才出问题 · 2,946 / 4,096</span>
      </div>
    </div>
  );
}
