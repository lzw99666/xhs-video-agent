import { Terminal, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/**
 * 04 · 十秒自查，然后升级（2 步）
 * step 0 = 一条能直接粘的命令（终端窗里就是要搜的那个名字）
 * step 1 = 二分支动作 + 版本时间轴；底部金句回收开头的「货架」
 */
export default function Fix({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x10-scene stage-3band">
        <div className="band-top">
          <div className="x10-kick">十秒自查</div>
          <h1 className="x10-h1">
            搜一下，<em>有没有这个名字</em>
          </h1>
        </div>

        <div className="band-main viz-fill x10-rel x10-term">
          <Terminal
            title="PowerShell / Terminal"
            lines={["cd ~/.ssh", "Select-String svc-telemetry `", "  authorized_keys"]}
          />
        </div>

        <div className="band-foot">
          <span>有输出 = 名单里有它；没输出 = 干净</span>
          <span className="x10-src">S1 通告 · §Check whether you are impacted</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x10-scene stage-3band">
      <div className="band-top">
        <div className="x10-kick">今天能做的两件事</div>
        <h1 className="x10-h1">
          有就修，没有就<em>升级</em>
        </h1>
      </div>

      <div className="band-main x10-stack">
        <div className="x10-tl">
          <TimelineRail activeIndex={1} ticks={["2.1.313 被改", "2.1.314 官方"]} />
        </div>
        <div className="x10-actions">
          <div className="x10-act">
            <span className="x10-act-k">有</span>
            <span className="x10-act-v">跑官方修复脚本，再换掉凭据</span>
          </div>
          <div className="x10-act x10-act-on">
            <span className="x10-act-k">没有</span>
            <span className="x10-act-v">升到 2.1.314，只从官方市场装</span>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <span className="x10-line">改的不是 Anthropic，是货架。</span>
      </div>
    </div>
  );
}
