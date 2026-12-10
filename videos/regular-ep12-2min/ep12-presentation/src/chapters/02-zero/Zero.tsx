import { TimelineRail } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../p12.css";

/**
 * 02 · 从零（1 步）
 * 每次新会话都是白纸一张；能看到的只有这一轮塞进去的东西。
 */
export default function Zero(_props: ChapterStepProps) {
  return (
    <div className="p12-scene stage-3band">
      <div className="band-top">
        <div className="p12-kick">那个文件凭什么管用</div>
        <h1 className="p12-h1 sm">
          它没记住你的<em>项目</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="zr-wrap">
          <div className="zr-board">
            <span className="t">空 白</span>
            <span className="s">每次新会话 · 都从这里开始</span>
            <div className="zr-chips">
              <span className="p12-chip">没有上次的记忆</span>
              <span className="p12-chip">没有你的仓库</span>
            </div>
          </div>
          <div className="zr-rail">
            <TimelineRail ticks={["周一", "周三", "今天"]} activeIndex={2} />
          </div>
        </div>
      </div>

      <div className="band-foot p12-foot">
        <span>能看到的，只有这轮对话里塞进去的东西</span>
        <span className="p12-src">S2 Claude Code 文档</span>
      </div>
    </div>
  );
}
