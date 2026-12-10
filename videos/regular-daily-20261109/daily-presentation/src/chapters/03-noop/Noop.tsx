import { ListStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./noop.css";

/**
 * 03 · 加一句废话，还是掉 65%（2 步）
 * step 0 = 管道里被塞进一句用不上的话
 * step 1 = 形状一挪，接龙就断
 */
export default function Noop({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="n9 stage-3band">
        <div className="band-top n9-top">
          <div className="n9-kick">更狠的证据</div>
          <h2 className="n9-h2">
            加一句<em>用不上</em>的话
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <PipelineFlow
              steps={["题目", "多余的句子", "三步推理", "答案"]}
              activeIndex={step === 0 ? 1 : 0}
            />
          </div>
        </div>

        <div className="band-foot n9-foot">
          <span>“其中两个数字是多余的” · 跟解题没关系 · 正确率照样 −65%</span>
          <span className="n9-src">arXiv:2410.05229</span>
        </div>
      </div>
    );
  }

  return (
    <div className="n9 stage-3band">
      <div className="band-top n9-top">
        <div className="n9-kick">形状一挪</div>
        <h2 className="n9-h2">
          接龙就<em>断</em>了
        </h2>
      </div>

      <div className="band-main">
        <div className="n9-stack">
          <ListStack
            items={[
              { label: "题面：原来的形状", value: "接得上" },
              { label: "接：先算单价 × 数量", value: "接得上" },
              { label: "中间塞进一句废话", value: "断开" },
              { label: "接出来的答案", value: "变了" },
            ]}
            activeIndex={2}
          />
        </div>
      </div>

      <div className="band-foot n9-foot">
        <span>换个客户名、改个金额再问一次，答案也跟着变 —— 这不是算，是抽奖</span>
        <span className="n9-src">全片主线</span>
      </div>
    </div>
  );
}
