import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";
import "../chapters.css";

/**
 * 07 · foryou（1 拍）
 *   该用 / 别用：四行清单（ListStack 竖排单挂即填满），右列用色区分「别用」
 */
export default function ForYouChapter({ step }: ChapterStepProps) {
  void step;
  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">该用 / 别用</div>
        <h2 className="pw-h2">
          留下脚本的活用它 · <em>点两下别用</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-foryou">
          <ListStack
            items={[
              { label: "每天点一遍后台", value: "该用" },
              { label: "批量截图 / 回归", value: "该用" },
              { label: "只点两下看看", value: "别用 · 官方 CLI" },
              { label: "工具式浏览器控制", value: "别用 · playwright-mcp" },
            ]}
            activeIndex={3}
          />
          <div className="pw-foryou-note">
            <b>code-first</b>
            <span>脚本本身，就是你要留下的东西</span>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
           分工是项目自己写的 · 微软官方那两个负责「点两下」与「工具式控制」
        </p>
        <span className="pw-src">README「Why this skill?」· 2026-12-08 实读</span>
      </div>
    </div>
  );
}
