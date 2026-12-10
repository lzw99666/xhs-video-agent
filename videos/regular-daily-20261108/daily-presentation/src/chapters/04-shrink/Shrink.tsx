import { Magnifier } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "../d08.css";

/**
 * 04 · 那缩小不就行了？（2 步）
 * step 0 = 缩到 500 宽，token 只剩 1/5，但字糊了
 * step 1 = 所以别缩，裁
 */
export default function Shrink({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">那缩小不行吗</div>
          <h2 className="d08-h2">
            token 只剩 <em>五分之一</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="d08-figure" style={{ height: "100%" }}>
            <div className="d08-pair" style={{ flex: "1 1 72%", minHeight: 0 }}>
              <ShotFrame src="/assets/aliyun-vision-tokens.png" url="原图 1080 宽">
                <div className="d08-tag">原图：字看得清</div>
              </ShotFrame>
              <ShotFrame
                className="d08-blur"
                src="/assets/aliyun-vision-tokens.png"
                url="缩到 500 宽"
              >
                <div className="d08-tag bad">缩到 500 宽：字糊了</div>
              </ShotFrame>
            </div>
            <div style={{ flex: "0 0 24%", minHeight: 0, display: "flex" }}>
              <Magnifier label="这行小字，认不出了" style={{ width: "100%", height: "100%" }} />
            </div>
          </div>
        </div>

        <div className="band-foot d08-foot">
          <span>省下的 token，是从细节里省出来的</span>
          <span className="d08-src">示意 · 按同一张图缩放对比</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d08-scene stage-3band">
      <div className="band-top">
        <div className="d08-kick">两头都要，只有一个动作</div>
        <h2 className="d08-h2">
          别缩，<em>裁</em>
        </h2>
      </div>

      <div className="band-main">
        <div style={{ display: "flex", gap: 24, width: "100%", height: "100%" }}>
          <div style={{ flex: "1 1 62%", minWidth: 0, display: "flex" }}>
            <ShotFrame src="/assets/aliyun-vision-tokens.png" url="只留要问的那一块">
              <div className="d08-crop-mask" />
              <div className="d08-crop-box" />
              <div className="d08-crop-label">只留这一块</div>
            </ShotFrame>
          </div>
          <div style={{ flex: "1 1 34%", minWidth: 0, display: "flex" }}>
            <Magnifier label="裁一半，省一半" style={{ width: "100%", height: "100%" }} />
          </div>
        </div>
      </div>

      <div className="band-foot d08-foot">
        <span>裁一半面积 → token 少一半，字还清楚</span>
        <span className="d08-src">动作</span>
      </div>
    </div>
  );
}
