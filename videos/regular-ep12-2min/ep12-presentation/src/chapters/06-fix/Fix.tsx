import { LoopArrow, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../p12.css";

/**
 * 06 · 落地（2 步）
 * step 0 = 今天能做：/init + @AGENTS.md
 * step 1 = 回收开头：它没变，只是没人告诉它规矩
 */
export default function Fix({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="p12-scene stage-3band">
        <div className="band-top">
          <div className="p12-kick">写准之后，今天就能动手</div>
          <h1 className="p12-h1 sm">
            跑一条<em>命令</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="fx-term" style={{ bottom: "12%" }}>
            <Terminal
              title="在仓库根目录"
              lines={["/init", "→ 扫描仓库结构", "→ 生成 AGENTS.md 草稿", "→ 已有文件只提建议"]}
            />
            <div className="fx-code">
              <span className="lab">两边共用：</span>
              <span>@AGENTS.md</span>
            </div>
          </div>
        </div>

        <div className="band-foot p12-foot">
          <span>Claude Code 缺省只在没有 CLAUDE.md 时读 AGENTS.md</span>
          <span className="p12-src">S2</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p12-scene stage-3band">
      <div className="band-top">
        <div className="p12-kick">回到开头那个"变傻"</div>
        <h1 className="p12-h1 sm">
          没人告诉它<em>规矩</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="fx-loop" style={{ bottom: "11%" }}>
          <LoopArrow label="每次开工" sublabel="重读一遍" />
        </div>
        <div className="fx-nodes">
          <span className="p12-chip">周一</span>
          <span className="p12-chip">周三</span>
          <span className="p12-chip on">今天 · 你没盯着的那次</span>
        </div>
      </div>

      <div className="band-foot p12-foot">
        <span>你把规矩写下来，它每次都重读</span>
        <span className="p12-src">S1 / S2</span>
      </div>
    </div>
  );
}
