import { CardGrid, DocStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./action.css";

const ITEMS = ["换话题就开新对话", "长文档先压成摘要", "管住回答的长度"];

/**
 * 05 · 三件事，和那个第二十轮（3 步）
 * step 0 = 三件事（第一件点亮）
 * step 1 = 长文档压成摘要，体积条塌到 1/10
 * step 2 = 三件事齐活 + 回收第二十轮
 */
export default function Action({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="a10 stage-3band">
        <div className="band-top a10-top">
          <div className="a10-kick">那怎么省</div>
          <h2 className="a10-h2">
            三件事，都<em>不用装工具</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <CardGrid items={ITEMS} cols={1} activeIndex={0} />
          </div>
        </div>

        <div className="band-foot a10-foot">
          <span>旧对话不会自己清空，它挂在每一次提问后面</span>
          <span className="a10-src">第一件最难改，也最省</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="a10 stage-3band">
        <div className="band-top a10-top">
          <div className="a10-kick">原文贴一次，之后每轮都在重发</div>
          <h2 className="a10-h2">
            五百页，压成<em>五百字</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="a10-press">
            <div className="a10-doc">
              <DocStack label="一份长文档" />
            </div>
            <div className="a10-gauge">
              <div className="a10-gauge-bar">
                <span className="a10-gauge-fill" />
              </div>
              <div className="a10-gauge-lab">
                <span>500 页</span>
                <span className="a10-gauge-to">→ 500 字</span>
              </div>
              <div className="a10-gauge-note">账单差 100 倍</div>
            </div>
          </div>
        </div>

        <div className="band-foot a10-foot">
          <span>先让它读完再总结，只把摘要贴进对话</span>
          <span className="a10-src">第二件</span>
        </div>
      </div>
    );
  }

  return (
    <div className="a10 stage-3band">
      <div className="band-top a10-top">
        <div className="a10-kick">第三件：管住回答长度</div>
        <h2 className="a10-h2">
          它不是变笨了
        </h2>
      </div>

      <div className="band-main">
        <div className="a10-wrap">
          <div className="viz-fill a10-cards">
            <CardGrid items={ITEMS} cols={1} activeIndex={2} />
          </div>
          <div className="a10-close">
            是你一直在为同一段话，<em>重复付钱</em>
          </div>
        </div>
      </div>

      <div className="band-foot a10-foot">
        <span>回到第 20 轮：第 1 轮 1 份，第 20 轮 20 份</span>
        <span className="a10-src">三件事齐活</span>
      </div>
    </div>
  );
}
