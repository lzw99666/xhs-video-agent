import { LoopArrow, TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import ogCover from "../../assets/og-cover.png";
import "../chapters.css";

/**
 * 08 · verdict（2 拍）
 *   1 循环：碎片 → 没目录 → 只能猜 → 答得编，圈心「先编目录」
 *   2 今晚三步（搜 / 装 / 跑一次）+ OG 封面 + 期号
 */
export default function VerdictChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene stage-3band">
        <div className="band-top gh-top">
          <div className="gh-kicker">回到开头</div>
          <h2 className="gh-h2">
            不是它笨 · 是你给的不是书
          </h2>
        </div>

        <div className="band-main">
          <div style={{ width: "78%", height: "88%" }}>
            <LoopArrow label="先编目录" sublabel="碎片 → 没目录 → 只能猜" />
          </div>
        </div>

        <div className="band-foot gh-foot">
          <p>
            <span className="gh-dot" />
            碎片不是书 · 编了目录，它才知道翻哪一页
          </p>
          <span className="gh-src">回收拍 1：那份「页码和条款全是编的」的答案</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">SKILL 日报 · 第 9 期 · 完</div>
        <h2 className="gh-h2">
          今晚三步 · <em>搜 · 装 · 跑一次</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-end">
          <TimelineRail
            ticks={["搜 Skill Seekers", "pip install", "跑一次 create"]}
            activeIndex={2}
          />
          <div className="gh-og">
            <img src={ogCover} alt="Skill_Seekers 官方 OG 封面" />
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          看它给你编出来的目录 —— 这就是它以后翻的那本书
        </p>
        <span className="gh-src">官方 OG 封面 (opengraph.githubassets.com) · 2026-12-05</span>
      </div>
    </div>
  );
}
