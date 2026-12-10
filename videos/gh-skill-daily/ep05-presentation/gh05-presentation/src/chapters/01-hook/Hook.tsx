import type { ChapterStepProps } from "../../registry/types";
import { CardGrid } from "../../components/viz";
import repoPage from "../../assets/repo-page.png";

/** 01 · 挑错 */
export default function Hook({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">SKILL 日报 · 第 5 期</span>
          <span className="g-spacer" />
          <span className="g-mono">coreyhaines31/marketingskills</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <h1 className="g-title-xl">
              AI 选错技能
            </h1>
            <div style={{ position: "relative", width: "100%", height: 560 }}>
              <div className="viz-fill">
                <CardGrid
                  items={["转化率", "写文案", "定价", "SEO", "上线", "投广告", "发邮件", "社区"]}
                  cols={4}
                  activeIndex={0}
                />
              </div>
            </div>
            <p className="g-ask-line">「落地页的留资表单，留几个字段？」</p>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            你装了八个技能，它只翻了第一个 —— <strong>其余七张，一次都没打开</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">叫 marketing skills</span>
        <span className="g-spacer" />
        <span className="g-mono">MIT · JavaScript</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-box">
            <img src={repoPage} alt="github.com 上 coreyhaines31/marketingskills 的仓库页：顶层目录列表、Star 60.1k、Fork 8.8k、MIT 协议" />
          </div>
          <div className="g-stats">
            <div className="g-stat">
              <span className="n">60,073</span>
              <span className="l">star</span>
            </div>
            <div className="g-stat">
              <span className="n">+540</span>
              <span className="l">三日新增</span>
            </div>
            <div className="g-stat is-on">
              <span className="n">53</span>
              <span className="l">个技能目录</span>
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          github.com 仓库页 · <strong>2026-11-13 实截</strong> · star 与日增为 fetch.py 实时抓取
        </p>
      </div>
    </div>
  );
}
