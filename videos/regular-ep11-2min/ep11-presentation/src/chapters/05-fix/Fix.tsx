import { CardGrid, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/**
 * 05 · 落地（2 步）
 * step 0 = 两档温度 + 一条纪律（2×2 卡）+ 温度刻度
 * step 1 = 三行收尾清单，回收开头三份答案
 */
export default function Fix({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x11-scene stage-3band">
        <div className="band-top">
          <div className="x11-kick">所以要稳</div>
          <h1 className="x11-h1">
            不是调出来的，
            <br />
            是<em>验</em>出来的
          </h1>
        </div>

        <div className="band-main">
          <div className="fx-wrap">
            <div className="fx-cards">
              <CardGrid
                cols={2}
                activeIndex={1}
                items={["要稳：0–0.2", "再加一道校验", "要发散：0.8 以上", "一次要十个"]}
              />
            </div>
            <div className="fx-scale">
              <div className="fx-line" />
              <div className="fx-band" style={{ left: "0%", width: "20%" }} />
              <div className="fx-band" style={{ left: "80%", width: "20%" }} />
              <div className="fx-band-txt" style={{ left: "10%" }}>
                改代码 / 跑测试 / 填表
              </div>
              <div className="fx-band-txt" style={{ left: "90%" }}>
                起名 / 想标题
              </div>
              <div className="fx-cap">温度 0 ───────────── 1：两端是两个不同工种</div>
            </div>
          </div>
        </div>

        <div className="band-foot x11-foot">
          <span>错了重跑，别指望一次就对</span>
          <span className="x11-src">S4 场景档位 · F9 低温度不保证正确</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x11-scene stage-3band">
      <div className="band-top">
        <div className="x11-kick">最后一句</div>
        <h1 className="fx-quote">
          温度是它的，
          <br />
          选择权是<em>你的</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="fx-list">
        <ListStack
          activeIndex={2}
          items={[
            { label: "温度别和 top-p 一起拧", value: "只调一个" },
            { label: "它每一步都在合法地选", value: "不是 bug" },
            { label: "把校验留在自己手里", value: "让它写，程序判" },
          ]}
        />
        </div>
      </div>

      <div className="band-foot x11-foot">
        <span>回到开头那三份答案</span>
        <span className="x11-src">回收 hook:1</span>
      </div>
    </div>
  );
}
