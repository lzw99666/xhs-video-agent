import type { ChapterStepProps } from "../../registry/types";
import { LoopArrow, TimelineRail } from "../../components/viz";
import ogCover from "../../assets/og-cover.png";
import "../chapters.css";

/**
 * 08 · verdict（2 拍）
 *   1 会写 ≠ 会跑：两栏对照 + 中间那块桥（执行器）
 *   2 三步动作 + 官方 OG 封面 + 期号
 */
export default function VerdictChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pw-scene stage-3band">
        <div className="band-top pw-top">
          <div className="pw-kicker">结论</div>
          <h2 className="pw-h2">
            会写 ≠ 会跑 · <em>中间差一层</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="pw-fill pw-verdict1">
            <div className="pw-pane pw-pane-left">
              <span>它早就会</span>
              <b>写代码</b>
              <p>语法、选择器、断言，都写得出来</p>
            </div>

            <div className="pw-bridge">
              <LoopArrow label="执行器" sublabel="让脚本真的跑起来" />
            </div>

            <div className="pw-pane pw-pane-right">
              <span>它一直缺</span>
              <b>跑起来</b>
              <p>依赖在哪、浏览器开没开、跑完对不对</p>
            </div>
          </div>
        </div>

        <div className="band-foot pw-foot">
          <p>
            <span className="pw-dot" />
            它没让 AI 变聪明 · 只是让手能落地
          </p>
          <span className="pw-src">本片结论 · 依据 run.js + SKILL.md 的工作流设计</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">SKILL 日报 · 第 11 期</div>
        <h2 className="pw-h2">
          今天一件事 · <em>交给它点一遍</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-verdict2">
          <TimelineRail ticks={["搜仓库名", "两步装好", "说：帮我点一遍"]} activeIndex={2} />
          <div className="pw-og">
            <img src={ogCover} alt="仓库官方 OG 封面" />
            <span>lackeyjb/playwright-skill</span>
          </div>
          <div className="pw-replay">
            <span>回收开头</span>
            <b>那个自己动起来的浏览器，就是你明天的工作台</b>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          截图不用你自己截 · 它会给你留下产物路径
        </p>
        <span className="pw-src">动作依据：SKILL.md「Workflow」第 2 / 6 步 · 2026-12-08</span>
      </div>
    </div>
  );
}
