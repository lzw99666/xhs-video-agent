import type { ChapterStepProps } from "../../registry/types";
import { Magnifier } from "../../components/viz";
import citationShot from "../../assets/citation-crop.png";

/** 05 · 技能①：citation-management */
export default function Skill1({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">citation-management · 三步</span>
          <span className="g-spacer" />
          <span className="g-mono">SKILL.md</span>
        </div>

        <div className="band-main">
          <div className="g-stack">
            <div className="g-shot-box g-shot-hero">
              <img
                src={citationShot}
                alt="citation-management 的 SKILL.md：frontmatter 列出 allowed-tools、compatibility 的 7 个数据源域名、metadata version 2.3，正文写明核对引用准确性"
              />
              <div className="g-mag-corner">
                <Magnifier label="核验" />
              </div>
            </div>

            <div className="g-flow3">
              <div className="g-flow3-item">
                <span className="n">01</span>
                <span className="t">找论文</span>
                <span className="s">OpenAlex · PubMed</span>
              </div>
              <div className="g-flow3-item">
                <span className="n">02</span>
                <span className="t">补齐出处</span>
                <span className="s">CrossRef · arXiv</span>
              </div>
              <div className="g-flow3-item is-on">
                <span className="n">03</span>
                <span className="t">逐条核 + 输出</span>
                <span className="s">BibTeX</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <p className="g-foot-note">
            先把作者、年份、出处补齐，再核 —— <strong>顺序写在说明书里</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">它想编，得先过七道门</span>
        <span className="g-spacer" />
        <span className="g-mono">compatibility</span>
      </div>

      <div className="band-main">
        <div className="g-gate-layout">
          <div className="g-gates">
            {[
              { host: "api.openalex.org", use: "论文库" },
              { host: "api.crossref.org", use: "元数据" },
              { host: "eutils.ncbi.nlm.nih.gov", use: "生物医学" },
              { host: "pmc.ncbi.nlm.nih.gov", use: "全文库" },
              { host: "doi.org", use: "链接解析" },
              { host: "export.arxiv.org", use: "预印本" },
              { host: "api.datacite.org", use: "数据集" },
            ].map((d, i) => (
              <span key={d.host} className={i < 4 ? "g-gate on" : "g-gate"}>
                <i>{String(i + 1).padStart(2, "0")}</i>
                <b>{d.host}</b>
                <em>{d.use}</em>
              </span>
            ))}
          </div>

          <div className="g-gate-side">
            <Magnifier label="逐条核验" />
            <span className="g-gate-note">7 个域名写死在</span>
            <span className="g-gate-note hi">compatibility</span>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          这就是流程和提示词的区别 —— <strong>它想编，也得先过这七道门</strong>
        </p>
      </div>
    </div>
  );
}
