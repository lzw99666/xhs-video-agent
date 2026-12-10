import { CardGrid } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 07 · for-you（1 拍）
 *   该装 / 别装 两列（6 张卡，前 3 张 = 该装，后 3 张 = 别装）
 */
export default function ForYouChapter({ step }: ChapterStepProps) {
  if (step !== 0) return null;
  return (
    <div className="gh-scene stage-3band gh-foryou">
      <div className="band-top gh-top">
        <div className="gh-kicker">边界 · 谁该装</div>
        <h2 className="gh-h2">
          它会替你<em>整理资料</em> · 不会替你聊天
        </h2>
      </div>

      <div className="band-main">
        <CardGrid
          items={[
            "该装 · 有内部文档",
            "该装 · 有课程视频",
            "该装 · 会被反复问",
            "别装 · 只问一次",
            "别装 · 不想碰命令行",
            "别装 · 要开箱即用",
          ]}
          cols={2}
          activeIndex={3}
        />
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          它给你的是资料包，不是聊天框
        </p>
        <span className="gh-src">按 README 适用范围与安装前提（Python 3.10+ / 命令行）归纳</span>
      </div>
    </div>
  );
}
