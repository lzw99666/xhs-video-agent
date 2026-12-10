import { DocStack, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import sourcesShot from "../../assets/sources.png";
import "../chapters.css";

/**
 * 02 · what（2 拍）
 *   1 拆成小文件 + 前面一份总目录（目录卡 → 6 张文件卡，放大镜落在命中行）
 *   2 十八种来源：真实 README 段 + 来源 chip
 */
export default function WhatChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene stage-3band">
        <div className="band-top gh-top">
          <div className="gh-kicker">机制 · 拆文件 + 编目录</div>
          <h2 className="gh-h2">
            拆成小文件 · 前面放一份<em>总目录</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="gh-what-stack">
            <div className="gh-docx">
              <DocStack label="200 页" />
            </div>
            <div className="gh-dir-card">
              <b>SKILL.md</b>
              <span>目录 · 6 章 · 每行指一个文件</span>
            </div>
            <div className="gh-files">
              <div className="gh-file">
                第 1 章<i>overview.md</i>
              </div>
              <div className="gh-file">
                第 2 章<i>install.md</i>
              </div>
              <div className="gh-file">
                第 3 章<i>billing.md</i>
              </div>
              <div className="gh-file">
                第 4 章<i>refund.md</i>
              </div>
              <div className="gh-file">
                第 5 章<i>api.md</i>
              </div>
              <div className="gh-file">
                第 6 章<i>faq.md</i>
              </div>
            </div>
            <div className="gh-mag">
              <Magnifier label="问哪章翻哪章" />
            </div>
          </div>
        </div>

        <div className="band-foot gh-foot">
          <p>
            <span className="gh-dot" />
            AI 先看目录，再翻对应那一页 —— 不用把两百页全塞进去
          </p>
          <span className="gh-src">references/ 按章节切分 · 目录由 generate 阶段产出</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gh-scene stage-3band">
      <div className="band-top gh-top">
        <div className="gh-kicker">18 种来源 · 一条命令一种</div>
        <h2 className="gh-h2">
          不只网页 · PDF、视频、Notion <em>都能抓</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="gh-sources">
          <div className="gh-win">
            <div className="gh-win-bar">
              <i />
              <i />
              <i />
              <span className="gh-win-url">README · All 18 source types</span>
            </div>
            <div className="gh-win-body">
              <img src={sourcesShot} alt="README 十八种来源" />
            </div>
          </div>
          <div className="gh-chips">
            <span className="gh-chip">网页文档</span>
            <span className="gh-chip">GitHub</span>
            <span className="gh-chip on">PDF</span>
            <span className="gh-chip">Word</span>
            <span className="gh-chip">PPT</span>
            <span className="gh-chip">视频</span>
            <span className="gh-chip">Notion</span>
            <span className="gh-chip">Confluence</span>
          </div>
        </div>
      </div>

      <div className="band-foot gh-foot">
        <p>
          <span className="gh-dot" />
          全 18 种见仓库 README · 这里只列最常用的 8 种
        </p>
        <span className="gh-src">README 实截 · 2026-12-05</span>
      </div>
    </div>
  );
}
