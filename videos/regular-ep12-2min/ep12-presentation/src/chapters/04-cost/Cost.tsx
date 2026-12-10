import { BarChart, CardGrid, ChatBubbles } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../p12.css";

/**
 * 04 · 代价（3 步）
 * step 0 = 占上下文预算，200 行建议
 * step 1 = @ 引入省不了空间，最多四层
 * step 2 = 它不是命令，冲突时当场的话赢
 */
export default function Cost({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="p12-scene stage-3band">
        <div className="band-top">
          <div className="p12-kick">说明书不是白给的</div>
          <h1 className="p12-h1 sm">
            它占<em>上下文</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="cs-wrap">
            <div className="cs-bar">
              <div className="cs-seg doc" style={{ width: "75%" }}>
                说明书 600 行
              </div>
              <div className="cs-seg code" style={{ left: "75%" }}>
                留给代码
              </div>
            </div>
            <div className="cs-chart">
              <BarChart
                bars={[
                  { label: "官方建议上限", value: 200 },
                  { label: "这份文件", value: 600 },
                ]}
                activeIndex={1}
              />
            </div>
          </div>
        </div>

        <div className="band-foot p12-foot">
          <span>超了不是读不完，是它开始挑着听</span>
          <span className="p12-src">S2 官方建议 200 行</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="p12-scene stage-3band">
        <div className="band-top">
          <div className="p12-kick">@ 引入看着整齐</div>
          <h1 className="p12-h1 sm">
            省不了<em>空间</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="p12-box">
            <CardGrid
              items={["主文件", "@引入 A", "@引入 B"]}
              cols={3}
              activeIndex={0}
            />
            <div className="cs-badge">套娃最多四层</div>
          </div>
        </div>

        <div className="band-foot p12-foot">
          <span>引入的文件照样整段展开；想省只能写短或按目录分片</span>
          <span className="p12-src">S2</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p12-scene stage-3band">
      <div className="band-top">
        <div className="p12-kick">省下的篇幅，换不来服从</div>
        <h1 className="p12-h1 sm">
          它不是<em>命令</em>
        </h1>
      </div>

      <div className="band-main">
        <div className="p12-box" style={{ bottom: "12%" }}>
          <ChatBubbles
            messages={[
              { role: "ai", text: "出厂设定（系统提示）" },
              { role: "user", text: "AGENTS.md 说明书" },
              { role: "user", text: "你当场打的字" },
              { role: "ai", text: "→ 当场的话算数" },
            ]}
            activeIndex={3}
          />
        </div>
        <div className="cs-sticker">
          <span className="p12-chip on">冲突时，当场的话赢</span>
        </div>
      </div>

      <div className="band-foot p12-foot">
        <span>它是一条用户消息，模型会尽量照做</span>
        <span className="p12-src">S2</span>
      </div>
    </div>
  );
}
