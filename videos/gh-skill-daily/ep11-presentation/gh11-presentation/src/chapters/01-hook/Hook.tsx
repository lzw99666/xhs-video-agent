import type { ChapterStepProps } from "../../registry/types";
import { DocStack } from "../../components/viz";
import "../chapters.css";

/**
 * 01 · hook（2 拍）
 *   1 演结果：浏览器自己填表 → 提交 → 截图（自绘示意，无第三方站点元素）
 *   2 会写 ≠ 会跑：一叠写满代码的纸 + 压暗的窗口 + 一条「找不到依赖包」
 */
export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pw-scene stage-3band">
        <div className="band-top pw-top">
          <div className="pw-kicker">SKILL 日报 · 第 11 期</div>
          <h1 className="pw-h1">
            浏览器自己动
            <br />
            写它的是 <em>AI</em>
          </h1>
        </div>

        <div className="band-main">
          <div className="pw-fill pw-hero">
            <div className="pw-browser">
              <div className="pw-bar">
                <i />
                <i />
                <i />
                <span className="pw-url">
                  <b>localhost:5173</b>/apply
                </span>
              </div>
              <div className="pw-page">
                <div className="pw-formtitle">入职信息</div>
                <div className="pw-row">
                  <span>姓名</span>
                  <div className="pw-in">
                    <b className="pw-type pw-t1">Ziv</b>
                  </div>
                </div>
                <div className="pw-row">
                  <span>邮箱</span>
                  <div className="pw-in">
                    <b className="pw-type pw-t2">ziv@studio.dev</b>
                  </div>
                </div>
                <div className="pw-row">
                  <span>用途</span>
                  <div className="pw-in">
                    <b className="pw-type pw-t3">批量截图</b>
                  </div>
                </div>
                <div className="pw-btn">提交</div>
                <div className="pw-ok">✓ 提交成功</div>
              </div>
            </div>

            <div className="pw-shot">
              <span>截图 · 12:04</span>
              <i />
              <i />
            </div>
          </div>
        </div>

        <div className="band-foot pw-foot">
          <p>
            <span className="pw-dot" />
            没人碰鼠标 · 这一段是 AI 当场写的代码在跑
          </p>
          <span className="pw-src">示意：表单页为本片自绘，不含第三方站点元素 · 2026-12-08</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">会写 ≠ 会跑</div>
        <h2 className="pw-h2">
          代码它写得出来 · <em>跑不起来</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-hook2">
          <div className="pw-code">
            <DocStack label="AI 写的脚本" />
          </div>

          <div className="pw-dead">
            <div className="pw-dead-bar">
              <i />
              <i />
              <i />
              <span>terminal</span>
            </div>
            <p className="pw-dead-line">
              <b>$</b> node test.js
            </p>
            <p className="pw-dead-err">找不到依赖包 · 脚本起不来</p>
          </div>

          <div className="pw-note">
            <b>你手上那些活</b>
            <span>每天点一遍后台、批量截图、回归测试</span>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          缺的不是代码 · 是让它真的跑起来的那一层
        </p>
        <span className="pw-src">机制：SKILL.md Workflow 段 · 2026-12-08 实读</span>
      </div>
    </div>
  );
}
