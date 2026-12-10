import { CardGrid, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 06 · skill23（2 拍）
 *   1 一次准备、导出 22 种目标（资料库 → 6 张目标卡）
 *   2 --index：先搜词定位到文件，再读那一页
 */
export default function Skill23Chapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene stage-3band">
        <div className="band-top gh-top">
          <div className="gh-kicker">导出 · 22 种目标</div>
          <h2 className="gh-h2">
            准备一次 · <em>到处能用</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="gh-targets">
            <div className="gh-hub">output/ · 一份资料库</div>
            <CardGrid
              items={[
                "Claude 技能包",
                "LangChain 文档块",
                "LlamaIndex 节点",
                "向量库切片",
                "Cursor 规则",
                "Windsurf 技能",
              ]}
              cols={2}
              activeIndex={0}
            />
          </div>
        </div>

        <div className="band-foot gh-foot">
          <p>
            <span className="gh-dot" />
            同一份资料，不用为每个工具重抓一遍
          </p>
          <span className="gh-src">README · 22 targets（此处列 6 个代表）· 2026-12-05</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">--index · 全文索引</div>
        <h2 className="gh-h2">
          先搜词 · 再读<em>那一页</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-search">
          <div className="gh-search-main">
            <div className="gh-mag2">
              <Magnifier label="定位" />
            </div>
            <div className="gh-search" style={{ gap: 18 }}>
              <div className="gh-search-box">
                <i />
                <span>退款政策</span>
              </div>
              <div className="gh-hit">
                <b>reference/faq.md#refund</b>
                <p>
                  命中 1 处 · 退款期限 30 天，需二级审批。
                  <br />
                  AI 只读这一节，不读整本。
                </p>
              </div>
            </div>
          </div>
          <div className="gh-compare">
            <div className="gh-compare-row">
              <span>读整本</span>
              <div className="gh-compare-bar full" />
              <b>200 页</b>
            </div>
            <div className="gh-compare-row">
              <span>读这一节</span>
              <div className="gh-compare-bar one" />
              <b>1 屏</b>
            </div>
          </div>
          <div className="gh-chips">
            <span className="gh-chip on">scripts/search.py</span>
            <span className="gh-chip">SQLite FTS5</span>
            <span className="gh-chip">默认关闭 · 加 --index 才生成</span>
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          省的不只是字数 —— 是它读偏那一页的概率
        </p>
        <span className="gh-src">README · Skill Search Index · 2026-12-05</span>
      </div>
    </div>
  );
}
