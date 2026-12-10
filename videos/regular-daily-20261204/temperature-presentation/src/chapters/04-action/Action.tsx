import { ListStack, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="tk-act stage-3band">
        <div className="band-top">
          <div className="kicker">所以</div>
          <h2 className="tk-ah">不稳定，就两个来源</h2>
        </div>
        <div className="band-main viz-fill">
          <div className="tk-two">
            <div className="tk-src">
              <div className="tk-src-row">
                <span className="tk-src-n">01</span>
                <div className="tk-src-txt">
                  <b>采样</b>
                  <i>每个字按分数抽签</i>
                </div>
                <em>一半</em>
              </div>
              <div className="tk-src-row tk-src-row--on">
                <span className="tk-src-n">02</span>
                <div className="tk-src-txt">
                  <b>负载</b>
                  <i>和多少人一起算</i>
                </div>
                <em>一半</em>
              </div>
            </div>
            <div className="tk-two-note">两个都能调，一个靠参数，一个靠场景</div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">都不是玄学，是两个能看懂的变量</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="tk-act stage-3band">
        <div className="band-top">
          <div className="kicker">动作一</div>
          <h2 className="tk-ah">要能复现</h2>
        </div>
        <div className="band-main viz-fill">
          <ListStack
            items={[
              { label: "温度压到 0 – 0.2", value: "收敛" },
              { label: "让它按固定格式输出", value: "可校验" },
              { label: "把结果存下来", value: "缓存" },
            ]}
            activeIndex={2}
          />
        </div>
        <div className="band-foot">
          <span className="label-mono">写代码、抽数据 · 重跑不一定一样，缓存比祈祷靠谱</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="tk-act stage-3band">
        <div className="band-top">
          <div className="kicker">动作二</div>
          <h2 className="tk-ah">
            要发散：<em className="tk-num">0.8 – 1.2</em>
          </h2>
        </div>
        <div className="band-main viz-fill">
          <div className="tk-names">
            <ListStack
              items={[
                { label: "沈知舟", value: "候选 1" },
                { label: "林见野", value: "候选 2" },
                { label: "周叙白", value: "候选 3" },
                { label: "顾行川", value: "候选 4" },
                { label: "江晚照", value: "候选 5" },
              ]}
              activeIndex={4}
            />
            <div className="tk-names-note">一次要五个候选，再自己挑</div>
          </div>
        </div>
        <div className="band-foot">
          <span className="label-mono">起名、写文案 · 别一次只问一个，还嫌它平庸</span>
        </div>
      </div>
    );
  }

  return (
    <div className="tk-act stage-3band">
      <div className="band-top">
        <div className="kicker">动作三</div>
        <h2 className="tk-ah">比较提示词，别在同一对话里</h2>
      </div>
      <div className="band-main viz-fill">
        <div className="tk-compare">
          <div className="tk-warn">
            <span className="tk-warn-k">同一对话</span>
            <span className="tk-warn-v">上一轮答案留在上下文，变量不止一个</span>
          </div>
          <div className="tk-rail">
            <TimelineRail ticks={["第 1 次", "第 2 次", "第 3 次", "第 4 次", "第 5 次"]} activeIndex={4} />
          </div>
          <div className="tk-compare-note">新开会话 × 5 次 · 看分布，不看单次</div>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">同一档跑五次，两个提示词才有可比性</span>
      </div>
    </div>
  );
}
