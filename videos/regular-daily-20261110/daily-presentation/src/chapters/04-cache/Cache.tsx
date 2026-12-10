import { ListStack } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./cache.css";

/**
 * 04 · 一折，一改就作废（2 步）
 * step 0 = 缓存命中按输入价 0.1 倍（真实价格表 cache read 列）
 * step 1 = 三种作废方式
 */
export default function Cache({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="c10 stage-3band">
        <div className="band-top c10-top">
          <div className="c10-kick">唯一能打折的地方</div>
          <h2 className="c10-h2">
            它叫<em>缓存</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="c10-shotwrap">
            <div className="c10-frame">
              <ShotFrame
                src={`${import.meta.env.BASE_URL}assets/or-cache-crop.png`}
                url="openrouter.ai/anthropic/claude-sonnet-5.5"
                alt="公开价目表：输入 2.00、输出 10.00、缓存读 0.10 美元每百万 token"
              />
            </div>
            <div className="c10-tag">
              <span className="c10-tag-n">0.1×</span>
              <span className="c10-tag-t">缓存读 = 输入价的一折</span>
            </div>
          </div>
        </div>

        <div className="band-foot c10-foot">
          <span>Cache read $0.10 / M · 写缓存 1.25×（5 分钟）或 2×（1 小时）</span>
          <span className="c10-src">OpenRouter · 2026-11-10</span>
        </div>
      </div>
    );
  }

  return (
    <div className="c10 stage-3band">
      <div className="band-top c10-top">
        <div className="c10-kick">前提：从头一字不差</div>
        <h2 className="c10-h2">
          改一个字，<em>全价重来</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="c10-wrap">
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "换一个模型", value: "作废" },
                { label: "改一个设置", value: "作废" },
                { label: "隔一小时再回来", value: "作废" },
              ]}
              activeIndex={2}
            />
          </div>
          <div className="c10-stamp">
            <span className="c10-stamp-t">−90%</span>
            <span className="c10-stamp-l" />
          </div>
        </div>
      </div>

      <div className="band-foot c10-foot">
        <span>5 分钟（API）/ 1 小时（订阅）后，整段按原价重读</span>
        <span className="c10-src">Anthropic 官方文章</span>
      </div>
    </div>
  );
}
