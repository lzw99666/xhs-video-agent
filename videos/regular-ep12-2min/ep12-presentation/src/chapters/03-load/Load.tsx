import { FolderTree, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../p12.css";

/**
 * 03 · 开工先读（2 步）
 * step 0 = 往上翻目录、拼成一段贴在最前面
 * step 1 = 子目录按需加载；最近的一份算数
 */
export default function Load({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="p12-scene stage-3band">
        <div className="band-top">
          <div className="p12-kick">开工第一步</div>
          <h1 className="p12-h1 sm">
            它往上<em>翻目录</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="ld-two">
            <div className="ld-pipe">
              <PipelineFlow
                steps={["当前目录", "上一级", "再上一级", "拼成一段"]}
                activeIndex={3}
              />
            </div>
            <div className="ld-notes">
              <span className="p12-chip on">全部拼接</span>
              <span className="p12-chip">不互相覆盖</span>
              <span className="p12-chip">越近越算数</span>
            </div>
          </div>
        </div>

        <div className="band-foot p12-foot">
          <span>当前目录 + 往上每一层，全部拼接</span>
          <span className="p12-src">S2</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p12-scene stage-3band">
      <div className="band-top">
        <div className="p12-kick">子目录的说明，晚一步加载</div>
        <h1 className="p12-h1 sm">
          读到那，才取<em>那份</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="p12-box">
          <FolderTree
            items={[
              "repo/  AGENTS.md",
              " apps/",
              "  web/  AGENTS.md  ← 就近生效",
              "  api/",
              " packages/ui/",
            ]}
            activeIndex={2}
          />
          <div className="ld-badge">OpenAI 主仓 88 个</div>
        </div>
      </div>

      <div className="band-foot p12-foot">
        <span>所以大仓库可以每个包一份规矩</span>
        <span className="p12-src">S1 / S2</span>
      </div>
    </div>
  );
}
