import { ListStack } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./price.css";

/**
 * 02 · 两个价，不是一个价（2 步）
 * step 0 = 计价单位：token / 输入 / 输出
 * step 1 = 真实价目：输入 $2 / 输出 $10 → 5 倍
 */
export default function Price({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="p10 stage-3band">
        <div className="band-top p10-top">
          <div className="p10-kick">计价单位</div>
          <h2 className="p10-h2">
            账单按 <em>token</em> 算
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "一个 token", value: "半个汉字" },
                { label: "你说的话 = 输入", value: "便宜" },
                { label: "它说的话 = 输出", value: "5 倍价" },
              ]}
              activeIndex={2}
            />
          </div>
        </div>

        <div className="band-foot p10-foot">
          <span>包月也一样：额度就是这么扣的</span>
          <span className="p10-src">Anthropic 官方文章</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p10 stage-3band">
      <div className="band-top p10-top">
        <div className="p10-kick">同一个 AI 模型</div>
        <h2 className="p10-h2">
          输出比输入贵<em>五倍</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="p10-shotwrap">
          <div className="p10-frame">
            <ShotFrame
              src={`${import.meta.env.BASE_URL}assets/or-sonnet-crop.png`}
              url="openrouter.ai/anthropic/claude-sonnet-5.5"
              alt="Claude Sonnet 5.5 公开价目：输入 2 美元、输出 10 美元每百万 token"
            />
          </div>
          <div className="p10-ratio">
            <span className="p10-ratio-n">×5</span>
            <span className="p10-ratio-t">输出单价是输入的五倍</span>
          </div>
        </div>
      </div>

      <div className="band-foot p10-foot">
        <span>输入 $2 / 输出 $10，每百万 token</span>
        <span className="p10-src">OpenRouter · 截于 2026-11-10</span>
      </div>
    </div>
  );
}
