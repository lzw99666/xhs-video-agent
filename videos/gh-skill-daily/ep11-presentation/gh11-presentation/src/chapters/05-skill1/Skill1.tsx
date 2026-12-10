import type { ChapterStepProps } from "../../registry/types";
import { Magnifier, PipelineFlow } from "../../components/viz";
import "../chapters.css";

/**
 * 05 · skill1（2 拍）
 *   1 别按坐标找：坐标网格错位 vs 按文字命中
 *   2 官方文档同款建议：四个定位器的优先链（前两个亮）
 */
export default function Skill1Chapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pw-scene stage-3band">
        <div className="band-top pw-top">
          <div className="pw-kicker">第一条规矩</div>
          <h2 className="pw-h2">
            别按坐标找 · <em>按人看得见的东西找</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="pw-fill pw-skill1a">
            <div className="pw-card pw-card-coord">
              <div className="pw-grid-page">
                <div className="pw-grid-in" />
                <div className="pw-cross">
                  <i />
                  <b>x:812 y:334</b>
                </div>
              </div>
              <p className="pw-card-title">按坐标点</p>
              <p className="pw-card-note">页面一改版 · 坐标全错位</p>
            </div>

            <div className="pw-card pw-card-text">
              <div className="pw-hit">
                <div className="pw-hit-btn">提交</div>
                <div className="pw-hit-ring" />
              </div>
              <div className="pw-hit-viz">
                <Magnifier label="按钮上的字" />
              </div>
              <p className="pw-card-title">按文字点</p>
              <p className="pw-card-note">字还在 · 脚本就还能跑</p>
            </div>
          </div>
        </div>

        <div className="band-foot pw-foot">
          <p>
            <span className="pw-dot" />
            getByRole → getByLabel → getByText → getByTestId 的先后顺序
          </p>
          <span className="pw-src">SKILL.md「Current Playwright patterns」· 2026-12-08 实读</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">官方文档也这么建议</div>
        <h2 className="pw-h2">
          按角色找 · <em>按标签找</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-skill1b">
          <PipelineFlow
            steps={["getByRole", "getByLabel", "getByText", "getByTestId"]}
            activeIndex={1}
          />
          <div className="pw-quote">
            <b>Test user-visible behavior</b>
            <span>Playwright Best Practices · 测用户看得见的行为</span>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          字还在，脚本就能跑 · 元素什么时候出来，也交给它等
        </p>
        <span className="pw-src">playwright.dev/docs/best-practices · locators · 2026-12-08 检索</span>
      </div>
    </div>
  );
}
