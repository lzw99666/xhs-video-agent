import type { ChapterStepProps } from "../../registry/types";
import { BarChart } from "../../components/viz";
import reportShot from "../../assets/schema-report.png";
import resultsShot from "../../assets/results.png";

/** 06 · 技能②③：报告长什么样 / 它自己公布的成绩 */
export default function Skill23({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">一份结构化数据报告的开头</span>
          <span className="g-spacer" />
          <span className="g-mono">Overall Grade B+</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-shot-box">
              <img
                src={reportShot}
                alt="仓库 README 里的真实报告样例：JSON-LD 3 块、Schema 类型 Organization/WebSite/SoftwareApplication、Critical 2、Warnings 5、Passed 18、总评 B+；硬伤是页面上有两位创始人而 founder 只写了一位"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <div className="g-chips">
              <span className="g-chip">JSON-LD 3 块</span>
              <span className="g-chip on">硬伤 2</span>
              <span className="g-chip">通过 18</span>
              <span className="g-chip on">总评 B+</span>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            报告中样例 · <strong>仓库自述</strong> · 2026-12-01 实截 · 硬伤定位到具体字段，不是「再加点标签」
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">它自己公布的成绩</span>
        <span className="g-spacer" />
        <span className="g-mono">12 weeks</span>
      </div>
      <div className="band-main">
        <div className="g-stack">
          <div className="g-shot-box">
            <img
              src={resultsShot}
              alt="仓库 README 的 Real results 段：Google Search Console 显示 12 周 10.8K 点击、324K 曝光、3.3% 点击率、平均排名 21.4；右侧 PageSpeed Insights 移动端性能 99、SEO 100"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          <div style={{ position: "relative", width: "66%", margin: "0 auto", aspectRatio: "1.45" }}>
            <div className="viz-fill">
              <BarChart
                bars={[
                  { label: "点击 10.8K", value: 10800 },
                  { label: "曝光 324K", value: 324000 },
                  { label: "速度 99", value: 99 },
                ]}
                activeIndex={1}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          仓库自述 · 自家单个站点 · <strong>无对照组</strong>，不能当「用了就涨」的证据
        </p>
      </div>
    </div>
  );
}
