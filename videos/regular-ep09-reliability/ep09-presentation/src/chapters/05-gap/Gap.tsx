import { BrowserWindow, DocStack, ListStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const PARTS = ["第 1 段", "第 2 段", "第 3 段", "第 4 段", "第 5 段"];
const SPLIT = [
  { label: "分步做对", value: "82.8%" },
  { label: "整件做完", value: "26.7%" },
];

/** 05 · 低在哪一步 —— 写对了没做；分步 vs 整单 */
export default function Gap({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">失败拆开看</div>
        {step === 0 ? (
          <h2 className="e9-h2">
            写<em>对</em>了，没做
          </h2>
        ) : step === 1 ? (
          <h2 className="e9-h2">
            分步 <em>vs</em> 整单
          </h2>
        ) : (
          <h2 className="e9-h2">
            每一段都对，<em>拼起来</em>不对
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <div className="e9-pair">
            <DocStack label="记录 · 已写对" />
            <BrowserWindow url="系统 · 那一格是空的" highlight={-1} />
          </div>
        ) : step === 1 ? (
          <ListStack items={SPLIT} activeIndex={1} />
        ) : (
          <div className="e9-side">
            <PipelineFlow steps={PARTS} activeIndex={4} />
            <div className="e9-side-note">
              <b>0</b>
              <span>成品 · 没有</span>
            </div>
          </div>
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>
          {step === 0
            ? "执行类失败里 62% 是这样：文字很漂亮，事情没发生"
            : step === 1
              ? "每道工序都合格，成品装不起来"
              : "五段全亮，右边空着"}
        </span>
        <span className="e9-src">来源：Stanford HAI · Failure analysis</span>
      </div>
    </div>
  );
}
