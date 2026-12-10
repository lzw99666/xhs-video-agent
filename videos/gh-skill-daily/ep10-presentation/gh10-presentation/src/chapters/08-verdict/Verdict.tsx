import { TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import tableShot from "../../assets/table.png";
import ogCover from "../../assets/og-cover.png";
import "../chapters.css";

/**
 * 08 · verdict（2 拍）
 *   1 README 六行对照表 + 两行结论：固定抽样喂时间 / 它喂变化
 *   2 今晚三步 + 官方 OG 封面 + 期号（回收开头那句「我看不了视频」）
 */
export default function VerdictChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cv-scene stage-3band">
        <div className="band-top cv-top">
          <div className="cv-kicker">回到机制 · 它到底改了什么</div>
          <h2 className="cv-h2">
            不是懂不懂 · 是<em>喂得对不对</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="cv-verdict">
            <div className="cv-table">
              <img src={tableShot} alt="README 固定抽样与场景检测的六行对照表" />
            </div>

            <div className="cv-twolines">
              <div className="cv-twoline">
                <span>固定抽样</span>
                <b>喂时间</b>
              </div>
              <div className="cv-twoline on">
                <span>它</span>
                <b>喂变化</b>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot cv-foot">
          <p>
            <span className="cv-dot" />
            变化之外再拿每秒一张兜底 · 三步合起来才是「更少但更有意义」
          </p>
          <span className="cv-src">README 六行对照表实截 · 2026-12-06</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">SKILL 日报 · 第 10 期 · 完</div>
        <h2 className="cv-h2">
          今天一个动作 · <em>跑一次</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="cv-end">
          <TimelineRail
            ticks={["搜仓库", "pip install", "跑一次"]}
            activeIndex={2}
          />
          <div className="cv-og">
            <img src={ogCover} alt="claude-real-video 官方 OG 封面" />
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          把清单丢给 AI，再问一次第八分钟讲了什么 —— 这次该有答案
        </p>
        <span className="cv-src">官方 OG 封面 · opengraph.githubassets.com · 2026-12-06</span>
      </div>
    </div>
  );
}
