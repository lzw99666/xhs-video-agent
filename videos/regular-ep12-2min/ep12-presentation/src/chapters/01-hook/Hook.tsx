import { FolderTree } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../p12.css";

/**
 * 01 · 钩子（2 步）
 * step 0 = 首帧 = 封面：同一个 AI，两个仓库两种表现
 * step 1 = 归因：差别在根目录的 AGENTS.md（说明书）
 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="p12-scene stage-3band">
        <div className="band-top">
          <div className="p12-kick">同一个 AI · 两个仓库 · 同一句指令</div>
          <h1 className="p12-h1">
            换个仓库，
            <br />
            就变<em>傻</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="p12-box" style={{ bottom: "8%" }}>
            <FolderTree
              items={[
                "别人的开源仓库/",
                "  src/auth/login.ts   改这里",
                "你的仓库/",
                "  src/login.ts",
                "  src/login-new.ts   新建（重复）",
              ]}
              activeIndex={4}
            />
          </div>
          <div className="hk-req">
            同一句：<b>帮我改个登录</b>
          </div>
        </div>

        <div className="band-foot p12-foot">
          <span>左边守规矩，右边自作主张</span>
          <span className="p12-src">场景示意</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p12-scene stage-3band">
      <div className="band-top">
        <div className="p12-kick">差别不在模型</div>
        <h1 className="p12-h1">
          在一个<em>文件</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="p12-box" style={{ bottom: "17%" }}>
          <FolderTree
            items={["my-app/", "  AGENTS.md   ← 在这", "  src/", "  package.json"]}
            activeIndex={1}
          />
        </div>
        <div className="hk-name">
          <span className="n">AGENTS.md</span>
          <span className="l">给 AI 看的说明书 · 已用于 6 万+ 开源项目</span>
        </div>
      </div>

      <div className="band-foot p12-foot">
        <span>写对它，你就不用每次从头解释</span>
        <span className="p12-src">S1 agents.md</span>
      </div>
    </div>
  );
}
