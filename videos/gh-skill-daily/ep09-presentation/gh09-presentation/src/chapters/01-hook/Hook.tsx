import { DocStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import repoHero from "../../assets/repo-hero.png";
import "../chapters.css";

/**
 * 01 · hook（2 拍）
 *   1 观众自己交过的那份东西：一摞 200 页文档 + 一个自信的气泡 + 红章「编的」
 *   2 真仓库页 + 三个数字（15.4k / 1.6k / MIT）
 */
export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene stage-3band">
        <div className="band-top gh-top">
          <div className="gh-kicker">SKILL 日报 · 第 9 期</div>
          <h1 className="gh-h1">喂了 200 页文档</h1>
          <h1 className="gh-h1" style={{ color: "var(--neg)" }}>AI 还是编</h1>
        </div>

        <div className="band-main">
          <div className="gh-hook-main">
            <div className="gh-doc">
              <DocStack label="200 页" />
            </div>
            <div className="gh-doc-tag">一份产品文档 · 200 页</div>
            <div className="gh-bubble">
              <p className="q">你：第三章讲了什么？</p>
              <p className="a">
                <span>第三章 4.2 条：</span>
                <span>退款期限 30 天，</span>
                <span>需二级审批。</span>
              </p>
              <div className="gh-stamp">编的</div>
            </div>
          </div>
        </div>

        <div className="band-foot gh-foot">
          <p>
            <span className="gh-dot" />
            它答得很顺 · 页码和条款全是拼出来的
          </p>
          <span className="gh-src">2026-12-05 · 长文档问答的典型失败：局部真实、位置错乱</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">Skill Seekers · 开源 · MIT</div>
        <h2 className="gh-h2">
          一万五千星 · 先给文档<em>编一本目录</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-win">
          <div className="gh-win-bar">
            <i />
            <i />
            <i />
            <span className="gh-win-url">github.com/yusufkaraaslan/Skill_Seekers</span>
          </div>
          <div className="gh-win-body">
            <img src={repoHero} alt="Skill_Seekers 仓库页" />
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <div className="gh-stats">
          <div className="gh-stat">
            <b>15.4k</b>
            <span>star</span>
          </div>
          <div className="gh-stat">
            <b>1.6k</b>
            <span>fork</span>
          </div>
          <div className="gh-stat">
            <b>MIT</b>
            <span>Python 3.10+</span>
          </div>
        </div>
        <span className="gh-src">github.com 实截 · 2026-12-05 · v3.11.0</span>
      </div>
    </div>
  );
}
