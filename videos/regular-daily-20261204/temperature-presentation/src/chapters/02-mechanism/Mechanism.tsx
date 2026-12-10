import { PipelineFlow, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Mechanism.css";

const DIST = [{ h: 116 }, { h: 36 }, { h: 22 }, { h: 15 }, { h: 10 }];
const FLAT = [{ h: 68 }, { h: 62 }, { h: 56 }, { h: 50 }, { h: 46 }];

export default function MechanismChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="tk-mech stage-3band">
        <div className="band-top">
          <div className="kicker">机制</div>
          <h2 className="tk-mh">每个字，都是抽出来的</h2>
        </div>
        <div className="band-main viz-fill">
          <PipelineFlow steps={["给候选词打分", "按分数排序", "抽一次签", "写出这个字"]} activeIndex={2} />
        </div>
        <div className="band-foot">
          <span className="label-mono">模型不查答案，它给词表里每个候选打分</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="tk-mech stage-3band">
        <div className="band-top">
          <div className="kicker">旋钮一</div>
          <h2 className="tk-mh">温度：把分布捏尖或摊平</h2>
        </div>
        <div className="band-main viz-fill">
          <div className="tk-temp">
            <figure className="tk-topfig">
              <img src="/assets/tm-top.png" alt="Thinking Machines 头图：下一个 token 的候选概率，garage 85%、rarefied 70%、mind 4% 等" />
              <figcaption className="label-mono">真实候选概率 · DeepSeek V3.1 · temperature=0</figcaption>
            </figure>
            <div className="tk-bars">
              <div className="tk-bar-col">
                <div className="tk-bar-title">温度 0.2</div>
                <div className="tk-bar-row">
                  {DIST.map((b, i) => (
                    <span key={i} className="tk-bar" style={{ height: b.h }} />
                  ))}
                </div>
                <div className="tk-bar-note">几乎只抽第一名</div>
              </div>
              <div className="tk-bar-col">
                <div className="tk-bar-title">温度 1.6</div>
                <div className="tk-bar-row">
                  {FLAT.map((b, i) => (
                    <span key={i} className="tk-bar" style={{ height: b.h }} />
                  ))}
                </div>
                <div className="tk-bar-note">冷门词也有机会</div>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">下方两组分布条为示意 · 按 softmax 定义绘制，非实测</span>
        </div>
      </div>
    );
  }

  return (
    <div className="tk-mech stage-3band">
      <div className="band-top">
        <div className="kicker">旋钮二</div>
        <h2 className="tk-mh">top-p：只留排队前九成</h2>
      </div>
      <div className="band-main viz-fill">
        <div className="tk-queue">
          <ListStack
            items={[
              { label: "候选 1", value: "42%" },
              { label: "候选 2", value: "累计 68%" },
              { label: "候选 3", value: "累计 83%" },
              { label: "候选 4", value: "累计 91%" },
              { label: "候选 5", value: "累计 97%" },
            ]}
            activeIndex={2}
          />
          <div className="tk-cut">
            <span className="tk-cut-line" />
            <span className="tk-cut-tag">累计 90% 处切断</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">温度管形状，top-p 管长度 · 示意，非实测</span>
      </div>
    </div>
  );
}
