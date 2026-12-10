import { ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./close.css";

/**
 * 05 · 回到那三张报价单（1 步）
 * 三张单子回来，这次每张都带一行代码，三个数终于对齐
 */
export default function Close({ step }: ChapterStepProps) {
  void step;
  return (
    <div className="z9 stage-3band">
      <div className="band-top z9-top">
        <div className="z9-kick">回到那三张报价单</div>
        <h2 className="z9-h2">
          看得见，才<em>敢用</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="z9-stack">
          <ListStack
            items={[
              { label: "报价单 1 · 3 * 400 * 1.06", value: "¥1,272" },
              { label: "报价单 2 · 3 * 400 * 1.06", value: "¥1,272" },
              { label: "报价单 3 · 3 * 400 * 1.06", value: "¥1,272" },
            ]}
            activeIndex={2}
          />
        </div>
      </div>

      <div className="band-foot z9-foot">
        <span>你可以今天就试：同一个数，让它算两遍，一遍嘴算，一遍跑代码</span>
        <span className="z9-src">看差多少</span>
      </div>
    </div>
  );
}
