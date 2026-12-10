import type { ChapterStepProps } from "../../registry/types";
import { PipelineFlow } from "../../components/viz";
import repoPage from "../../assets/repo-page.png";

/** 02 · 它是什么 */
export default function What({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="badge-mono is-accent">147,621 ★</span>
          <span className="g-kicker">今日 +1,422</span>
          <span className="g-spacer" />
          <span className="g-mono">MIT · Python</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-window">
              <div className="g-winbar">
                <i />
                <i />
                <i />
                <span>github.com/nextlevelbuilder/ui-ux-pro-max-skill</span>
              </div>
              <img
                className="g-shot"
                src={repoPage}
                style={{ height: 580 }}
                alt="ui-ux-pro-max-skill 仓库页真实截图（深色主题）"
              />
            </div>
            <div className="g-data">
              <div className="g-data-row">
                <span className="k">Stars</span>
                <span className="v hi">147,621</span>
              </div>
              <div className="g-data-row">
                <span className="k">今日新增</span>
                <span className="v">+1,422</span>
              </div>
              <div className="g-data-row">
                <span className="k">Forks</span>
                <span className="v">15,619</span>
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            github.com 仓库页 · <strong>2026-11-10 实截</strong> · 建仓 2025-11-30
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">五路并查</span>
        <span className="g-spacer" />
        <span className="g-mono">search.py</span>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <PipelineFlow
            steps={[
              "产品类型 · 192 类",
              "UI 风格 · 80 种",
              "配色 · 192 套",
              "页面结构 · 34 版式",
              "字体配对 · 74 组",
              "设计系统 · 含「别做」",
            ]}
            activeIndex={2}
          />
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          五路拼成一份规则，最后一段永远是<strong>否定项</strong>
        </p>
      </div>
    </div>
  );
}
