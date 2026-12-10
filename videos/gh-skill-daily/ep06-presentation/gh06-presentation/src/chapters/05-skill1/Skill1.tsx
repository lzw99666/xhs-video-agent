import type { ChapterStepProps } from "../../registry/types";
import { ListStack, PipelineFlow } from "../../components/viz";
import agentsDir from "../../assets/agents-dir.png";

/** 05 · 技能①：怎么跑一次审计 */
export default function Skill1({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">/seo audit 加一个网址</span>
          <span className="g-spacer" />
          <span className="g-mono">agents/ 20</span>
        </div>
        <div className="band-main">
          <div className="g-split">
            <div style={{ position: "relative", width: "100%", aspectRatio: "0.8" }}>
              <div className="viz-fill">
                <PipelineFlow
                  steps={["先判断站类型", "派 18 个 agent", "交修复单"]}
                  activeIndex={1}
                />
              </div>
            </div>
            <div className="g-stack">
              <div className="g-shot-strip">
                <img
                  src={agentsDir}
                  alt="github.com/AgriciDaniel/claude-seo/tree/main/agents 目录页：20 个 seo-*.md 专家定义文件"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <div className="g-chips">
                <span className="g-chip on">SaaS</span>
                <span className="g-chip on">本地店</span>
                <span className="g-chip on">电商</span>
                <span className="g-chip on">出版站</span>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            先判站类型再选检查项 —— <strong>同一套清单，不同站查的东西不一样</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">交的是修复单，不是警告墙</span>
        <span className="g-spacer" />
        <span className="g-mono">10–15 min</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div style={{ position: "relative", width: "78%", margin: "0 auto", aspectRatio: "0.94" }}>
            <div className="viz-fill">
              <ListStack
                items={[
                  { label: "依据：这条为什么成立", value: "references" },
                  { label: "依赖：先修哪一个", value: "优先级" },
                  { label: "验证：修完怎么看", value: "check" },
                ]}
                activeIndex={2}
              />
            </div>
          </div>
          <div className="g-chips">
            <span className="g-chip">排序过，不是按字母</span>
            <span className="g-chip">Markdown / PDF / JSON 都能出</span>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          每条建议都带「凭什么这么说」和「怎么确认修好了」 —— <strong>不用回来问第二遍</strong>
        </p>
      </div>
    </div>
  );
}
