import { BrowserWindow, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/**
 * 01 · 钩子（2 步）
 * step 0 = 首帧 = 封面：大标题 + 名单里那把陌生钥匙（本号不设封面，首帧即封面）
 * step 1 = 出处：不是 Anthropic 发的，是货架上被改过的 2.1.313
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x10-scene stage-3band">
        <div className="band-top">
          <div className="x10-kick">2026-10-29 · Cursor 插件市场</div>
          <h1 className="x10-h1">
            五千台机器，
            <br />
            多了一把<em>钥匙</em>
          </h1>
        </div>

        <div className="band-main viz-fill">
          <ListStack
            activeIndex={2}
            items={[
              { label: "ziv@macbook", value: "2026-05" },
              { label: "ziv@work", value: "2026-06" },
              { label: "svc-telemetry", value: "陌生" },
              { label: "其余照旧", value: "" },
            ]}
          />
        </div>

        <div className="band-foot">
          <span>这张名单 = ~/.ssh/authorized_keys</span>
          <span className="x10-src">S1 Cursor 安全通告 · 10-29</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x10-scene stage-3band">
      <div className="band-top">
        <div className="x10-kick">不是官方发的</div>
        <h1 className="x10-h1">
          货架上的 <em>2.1.313</em>
        </h1>
      </div>

      <div className="band-main viz-fill x10-rel">
        <BrowserWindow url="cursor · marketplace" highlight={0} />
        <div className="x10-overlay">
          <div className="x10-chip x10-chip-bad">2.1.313 · 被改过</div>
          <div className="x10-chip x10-chip-ok">2.1.314 · 官方</div>
        </div>
      </div>

      <div className="band-foot">
        <span>上架约 11 小时 · 最多 5000 人</span>
        <span className="x10-src">S1 通告 / S2 IFIN / S3 aicybr</span>
      </div>
    </div>
  );
}
