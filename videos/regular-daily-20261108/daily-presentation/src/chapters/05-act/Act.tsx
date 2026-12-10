import { DocStack, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d08.css";

/**
 * 05 · 三条动作 + 回收钩子（2 步）
 * step 0 = 今天能用的三条
 * step 1 = 回扣首拍：你让它一次读了三页纸
 */
export default function Act({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">今天能用的三条</div>
          <h2 className="d08-h2">
            裁，别<em>缩</em>
          </h2>
        </div>

      <div className="band-main">
        <div className="viz-fill" style={{ height: "96%", width: "92%", margin: "0 auto" }}>
          <ListStack
            items={[
              { label: "裁掉无关区域", value: "首选" },
              { label: "纯文字直接复制", value: "省最多" },
              { label: "长截图分段发", value: "最稳" },
            ]}
            activeIndex={-1}
          />
        </div>
      </div>

        <div className="band-foot d08-foot">
          <span>图的成本按像素算，不按内容算</span>
          <span className="d08-src">动作清单</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d08-scene stage-3band">
      <div className="band-top">
        <div className="d08-kick">先别怪它记性差</div>
        <h2 className="d08-h2">
          你让它一次读了三页纸
        </h2>
      </div>

      <div className="band-main">
        <div className="d08-figure" style={{ height: "100%" }}>
          <div style={{ flex: "1 1 52%", minHeight: 0, display: "flex" }}>
            <DocStack label="三页纸" style={{ width: "100%", height: "100%" }} />
          </div>
          <p className="d08-big" style={{ textAlign: "center", fontSize: 62, lineHeight: 1.16 }}>
            你付的是<em>整张图</em>的像素钱
          </p>
          <p className="d08-note" style={{ textAlign: "center" }}>
            哪怕你只关心其中一行字
          </p>
        </div>
      </div>

      <div className="band-foot d08-foot">
        <span>信源：阿里云百炼官方文档 / arXiv:2502.13923 · 2026-11-08 抓取</span>
        <span className="d08-src">结尾回收</span>
      </div>
    </div>
  );
}
