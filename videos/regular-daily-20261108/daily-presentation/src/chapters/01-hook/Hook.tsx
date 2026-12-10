import { ListStack, Magnifier } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "../d08.css";

/**
 * 01 · 一张截图进来，先被切开（2 步）
 * step 0 = 首帧 = 封面：截图被网格切开，计数器 2645
 * step 1 = 代价：聊到第五张，第一张被挤出去了
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">本地截图 · 第一步</div>
          <h1 className="d08-h1">
            一张截图，
            <br />
            等于<em>三页字</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <ShotFrame
              src="/assets/aliyun-vision-tokens.png"
              url="help.aliyun.com/zh/model-studio/vision"
            >
              <div className="d08-grid" />
              <div className="d08-counter">
                2,645
                <small>TOKENS</small>
              </div>
              <div className="d08-lens">
                <Magnifier label="" style={{ width: "100%", height: "100%" }} />
              </div>
            </ShotFrame>
          </div>
        </div>

        <div className="band-foot d08-foot">
          <span>你发的是图，它读的是格子</span>
          <span className="d08-src">1080×1920 · 按 784 像素/块推算</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d08-scene stage-3band">
      <div className="band-top">
        <div className="d08-kick">聊到第五张</div>
        <h2 className="d08-h2">
          它忘了<em>第一张</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill" style={{ width: "92%", height: "96%", margin: "0 auto" }}>
          <ListStack
            items={[
              { label: "第一张：还在", value: "1" },
              { label: "第二张：还在", value: "2" },
              { label: "第三张：还在", value: "3" },
              { label: "第四张：还在", value: "4" },
              { label: "第五张：挤出边界", value: "5" },
            ]}
            activeIndex={4}
          />
        </div>
      </div>

      <div className="band-foot d08-foot">
        <span>占的是同一块地方，叫上下文 —— 它一次能记住的总量</span>
        <span className="d08-src">全片主线</span>
      </div>
    </div>
  );
}
