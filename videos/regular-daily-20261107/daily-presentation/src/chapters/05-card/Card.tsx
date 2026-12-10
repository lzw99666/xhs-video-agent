import { CardGrid } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import repoShot from "../../assets/llamacpp-repo.png";
import "../d07.css";

/**
 * 05 · 你的卡能装多少（1 步）
 * 手算法 + 三档对照 + 真正动手的开源项目（真实仓库页截图）
 */
export default function Card(_props: ChapterStepProps) {
  return (
    <div className="d07-scene stage-3band">
      <div className="band-top">
        <div>
          <div className="d07-kick">手算法 · 参数量 × 0.6 + 1~4G + 15%</div>
          <h1 className="d07-h1">
            你的卡，<em>能装多少</em>
          </h1>
        </div>
      </div>

      <div className="band-main">
        <div className="d07-split" style={{ gridTemplateColumns: "1.05fr 0.95fr" }}>
          <div className="viz-fill" style={{ height: "100%" }}>
            <CardGrid
              items={["8 G → 7B 四位", "12 G → 13B 四位", "24 G → 30B 四位"]}
              cols={1}
              activeIndex={0}
            />
          </div>
          <div className="d07-col" style={{ justifyContent: "space-between", gap: 18 }}>
            <div className="d07-shot d07-shot-repo" style={{ height: "34%", backgroundImage: `url(${repoShot})`, backgroundSize: "cover", backgroundPosition: "top left" }}>
              <span className="d07-shot-tag">真实仓库页 · 2026-11-07 自截</span>
            </div>
            <div className="d07-mem-cap">
              真要跑，动手的是 llama.cpp 这类开源项目 —— 它负责把压好的模型塞进显存里转起来
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot d07-foot">
        <span>算完再挑模型，别反过来</span>
        <span className="d07-src">S4 / S5</span>
      </div>
    </div>
  );
}
