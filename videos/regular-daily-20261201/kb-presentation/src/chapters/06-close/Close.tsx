import { DocStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./close.css";

export default function Close({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cl stage-3band">
        <div className="band-top cl-top">
          <div className="cl-kick">这套做法的价格</div>
          <h2 className="cl-h2">
            <em>$1.02</em> / 百万 token
          </h2>
        </div>

        <div className="band-main cl-main">
          <div className="cl-price">
            <span className="cl-price-big">$1.02</span>
            <span className="cl-price-sub">一次性 · 开提示词缓存</span>
            <span className="cl-price-note">≈ 一块钱，换整库补上归属信息</span>
          </div>
          <div className="cl-doc">
            <DocStack label="整库文档" />
          </div>
        </div>

        <div className="band-foot cl-foot">
          <span>800 token 一块 / 每块配 100 token 上下文</span>
          <span className="cl-src">Anthropic · Introducing Contextual Retrieval · 2024-09-19</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="cl stage-3band">
        <div className="band-top cl-top">
          <div className="cl-kick">但不是每份资料都要折腾</div>
          <h2 className="cl-h2">
            <em>20 万 token</em> 以内，别搭 RAG
          </h2>
        </div>

        <div className="band-main cl-main2">
          <div className="cl-doc">
            <DocStack label="约 500 页" />
          </div>
          <ul className="cl-facts">
            <li>
              <b>200,000</b> token
            </li>
            <li>≈ 500 页材料</li>
            <li>整库塞进提示词，比检索省事</li>
          </ul>
        </div>

        <div className="band-foot cl-foot">
          <span>开提示词缓存：延迟降一半以上，成本最多降九成</span>
          <span className="cl-src">Anthropic · 2024-09-19</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cl stage-3band">
      <div className="band-top cl-top">
        <div className="cl-kick">超过五百页</div>
        <h2 className="cl-h2">
          记住<em>三件事</em>
        </h2>
      </div>

      <div className="band-main cl-main3">
        <ol className="cl-list">
          <li>
            <span className="cl-n">01</span>
            <span className="cl-t">块设成 400 token</span>
            <span className="cl-s">中文约三百到五百字</span>
          </li>
          <li>
            <span className="cl-n">02</span>
            <span className="cl-t">重叠设 0</span>
            <span className="cl-s">测完不够再加 10–20%</span>
          </li>
          <li>
            <span className="cl-n">03</span>
            <span className="cl-t">每段前补一行标题</span>
            <span className="cl-s">文档名 + 第几节</span>
          </li>
        </ol>
      </div>

      <div className="band-foot cl-foot">
        <span>答非所问，多半不是模型笨 —— 是它拿到的那一块，没写答案属于谁</span>
        <span className="cl-src">2026-12-01</span>
      </div>
    </div>
  );
}
