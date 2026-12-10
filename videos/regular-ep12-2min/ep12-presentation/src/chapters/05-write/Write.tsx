import { DocStack, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../p12.css";

/**
 * 05 · 怎么写（2 步）
 * step 0 = 三样：命令 / 目录 / 禁区
 * step 1 = 别复述 README，别写空话
 */
export default function Write({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="p12-scene stage-3band">
        <div className="band-top">
          <div className="p12-kick">效力有限，就得写准</div>
          <h1 className="p12-h1 sm">
            三样就<em>够</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="p12-box">
            <ListStack
              items={[
                { label: "命令", value: "pnpm install" },
                { label: "目录", value: "src · api" },
                { label: "禁区", value: "legacy/" },
              ]}
              activeIndex={0}
            />
          </div>
        </div>

        <div className="band-foot p12-foot">
          <span>命令要能直接复制，别写"记得装依赖"</span>
          <span className="p12-src">S1 示例结构</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p12-scene stage-3band">
      <div className="band-top">
        <div className="p12-kick">也别复述 README</div>
        <h1 className="p12-h1 sm">
          它要的是<em>指令</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="wr-pair" style={{ bottom: "24%" }}>
          <div className="p12-card">
            <div className="p12-card-h">README</div>
            <div className="p12-card-b">
              <DocStack label="给人看的" />
            </div>
          </div>
          <div className="p12-card on">
            <div className="p12-card-h">AGENTS.md</div>
            <div className="p12-card-b">
              <DocStack label="给 AI 下指令的" />
            </div>
          </div>
        </div>
        <div className="wr-strike">
          <span>写"写干净代码"这种话</span>
          <span className="x">改不了任何一个决定</span>
        </div>
      </div>

      <div className="band-foot p12-foot">
        <span>只占地方，不改变它的行为</span>
        <span className="p12-src">S1 FAQ</span>
      </div>
    </div>
  );
}
