import { BarChart, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./action.css";

const STEPS = [
  { label: "只裁你要它看的那块", value: "≤1200 px" },
  { label: "长边压在 1568 以内", value: "超了必缩" },
  { label: "字太小就放大再截", value: "别硬看" },
];

export default function Action({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac stage-3band">
        <div className="band-top ac-top">
          <div className="ac-kick">三步里的第一步</div>
          <h2 className="ac-h2">
            只裁你要它看的那<em>一块</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <ListStack items={STEPS} activeIndex={0} />
          </div>
        </div>

        <div className="band-foot ac-foot">
          <span>裁到 1200 像素宽以内 · 别传整屏</span>
          <span className="ac-src">同样一笔 token，全花在那块上</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ac stage-3band">
        <div className="band-top ac-top">
          <div className="ac-kick">还有两步</div>
          <h2 className="ac-h2">
            压长边，<em>放大字</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <ListStack items={STEPS} activeIndex={2} />
          </div>
        </div>

        <div className="band-foot ac-foot">
          <span>长边 ≤ 1568 · 反正传上去也会被缩</span>
          <span className="ac-src">字太小，先放大再截</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ac stage-3band">
      <div className="band-top ac-top">
        <div className="ac-kick">回到开头</div>
        <h2 className="ac-h2">
          差的不是价格，是<em>切法</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <BarChart
            bars={[
              { label: "GPT", value: 765 },
              { label: "Claude", value: 1334 },
              { label: "千问", value: 963 },
            ]}
            activeIndex={-1}
          />
        </div>
      </div>

      <div className="band-foot ac-foot">
        <span className="ac-close">格子里的字，谁也读不出来</span>
        <span className="ac-src">面积 · 瓦片 · 方格，切的都是三十像素一格</span>
      </div>
    </div>
  );
}
