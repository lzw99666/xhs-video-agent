import { BarChart, DocStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Cost.css";

const LONG_TEXT =
  "今天给大家分享一套我最近在用的效率方法。首先我们要明确目标，把每天要做的事情分成轻重缓急，然后按照优先级依次处理。其次要学会拆解任务，把一个大目标拆成若干个小步骤，每完成一步就给自己一点正向反馈。第三点也是最重要的一点，就是保持专注，尽量减少打扰，把手机放远一点。最后，坚持复盘，每天花十分钟回顾今天的得失，长期下来你会发现自己进步非常明显。希望这套方法对你有帮助，如果觉得有用可以点赞收藏，也可以转发给身边需要的朋友，我们一起变得更好。";

const CORE = "把每天要做的事分成轻重缓急，按优先级依次处理。";

export default function CostChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ct scene stage-3band">
        <div className="band-top ct-top">
          <div className="kicker">多出来的是什么</div>
          <h2 className="ct-h2">
            300 字里，有用的<span className="ct-em">只有 50</span>
          </h2>
        </div>

        <div className="band-main ct-main">
          <div className="ct-stack">
            <DocStack label="它交的稿" />
          </div>
          <div className="ct-sheet">
            <p className="ct-body">{LONG_TEXT}</p>
            <p className="ct-core">{CORE}</p>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">铺垫 · 重复 · 把一句结论拆成三段（示例文案「示意」，字数与结构按本篇论点构造）</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ct scene stage-3band">
      <div className="band-top ct-top">
        <div className="kicker">你付的时间</div>
        <h2 className="ct-h2">
          读完 40 秒，<span className="ct-em">抓重点 5 秒</span>
        </h2>
      </div>

      <div className="band-main ct-main">
        <div className="ct-bars">
          <BarChart bars={[{ label: "读完 300 字", value: 40 }, { label: "抓重点", value: 5 }]} activeIndex={0} />
        </div>
        <div className="ct-tax">
          <span className="ct-tax-num">35 秒</span>
          <span className="ct-tax-txt">叫字数税 · 每次它写多，你都在替它交</span>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">按中文默读 400–500 字/分钟估算 · 300 字 ≈ 36–45 秒</span>
      </div>
    </div>
  );
}
