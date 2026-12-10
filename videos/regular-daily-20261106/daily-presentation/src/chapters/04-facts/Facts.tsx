import { BarChart } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d06.css";

/**
 * 04 · 第三层：事（2 步）
 * 14 没有具体的人和事（三个空槽）/ 15 显著提升，提升了多少
 */
export default function Facts({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">第三层 · 最要命</div>
          <h1 className="d06-h1 sm">
            没有具体的<em>人和事</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="d06-figure">
            <div className="d06-avatar">
              谁的
              <br />
              照片
            </div>
            <div className="d06-slots">
              <div className="d06-slot">
                <span className="k">姓名</span>
                <span className="v">—</span>
              </div>
              <div className="d06-slot">
                <span className="k">时间</span>
                <span className="v">—</span>
              </div>
              <div className="d06-slot">
                <span className="k">具体数字</span>
                <span className="v">—</span>
              </div>
              <div className="d06-chip">全文只留下：很多用户 · 显著提升</div>
            </div>
          </div>
          <div className="d06-mark">具体的事实，被换成了泛化、正面的说法</div>
        </div>
        <div className="band-foot d06-foot">
          <span>清单把这个现象叫「向均值回归」</span>
          <span className="d06-src">S1</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d06-scene stage-3band">
      <div className="band-top">
        <div className="d06-kick">拆开一句套话</div>
        <h1 className="d06-h1">
          提升了<em>多少</em>？
        </h1>
      </div>
      <div className="band-main">
        <div className="viz-fill" style={{ height: "86%" }}>
          <BarChart bars={[{ label: "显著提升", value: 0 }]} activeIndex={0} />
        </div>
        <div className="d06-big">?</div>
        <div className="d06-mark">说不出来。这一句就是它假的地方</div>
      </div>
      <div className="band-foot d06-foot">
        <span>没有数字的结论，等于没有结论</span>
        <span className="d06-src">自查句</span>
      </div>
    </div>
  );
}
