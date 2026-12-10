import type { ChapterStepProps } from "../../registry/types";
import { PipelineFlow } from "../../components/viz";
import skillmdTop from "../../assets/skillmd-top.png";
import "../chapters.css";

/**
 * 02 · what（2 拍）
 *   1 补的是中间那一段：说明 → 执行器 → 浏览器
 *   2 说明具体到 SKILL.md（真实页实截 + 215 行读数）
 */
export default function WhatChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pw-scene stage-3band">
        <div className="band-top pw-top">
          <div className="pw-kicker">补的是中间那一段</div>
          <h2 className="pw-h2">
            说明管怎么想 · <em>执行器管真跑</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="pw-fill pw-what1">
            <PipelineFlow steps={["说明", "执行器", "浏览器"]} activeIndex={2} />
            <div className="pw-chips">
              <span>说明 · 碰到网页先干什么</span>
              <span>执行器 · 把脚本真的启动</span>
            </div>
          </div>
        </div>

        <div className="band-foot pw-foot">
          <p>
            <span className="pw-dot" />
            工具叫 playwright-skill · 一个技能 = 一份说明 + 一个入口
          </p>
          <span className="pw-src">结构：README「Understanding the Structure」· 2026-12-08 实读</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">说明叫 SKILL.md</div>
        <h2 className="pw-h2">
          两百一十五行 · <em>都写在这</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-what2">
          <div className="pw-frame pw-frame-md">
            <img src={skillmdTop} alt="SKILL.md 页面实截" />
          </div>
          <div className="pw-badge">
            <b>215</b>
            <span>行 · 163 loc · 7.56 KB</span>
          </div>
          <div className="pw-callout">
            <span>先探本机服务</span>
            <span>再写脚本</span>
            <span>跑完核对页面</span>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          页面读数 215 行 · 图内 frontmatter 写明 version 5.0.0 与允许的工具
        </p>
        <span className="pw-src">github.com/lackeyjb/playwright-skill · SKILL.md · 2026-12-08 实截</span>
      </div>
    </div>
  );
}
