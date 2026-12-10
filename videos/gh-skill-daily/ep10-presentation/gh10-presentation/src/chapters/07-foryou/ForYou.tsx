import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 07 · for-you（1 拍）
 *   该装 3 类 / 别装 2 类，两列并置；右列描边转橙 = 这期不建议。
 */
export default function ForYouChapter({ step }: ChapterStepProps) {
  if (step !== 0) return null;
  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">边界 · 该装 / 别装</div>
        <h2 className="cv-h2">
          它让你<em>看见</em> · 不是让你懂
        </h2>
      </div>

      <div className="band-main">
        <div className="cv-foryou">
          <div className="cv-col">
            <h3>该装</h3>
            <ul>
              <li>网课、讲座，想定位到第几分钟</li>
              <li>会议录像，要翻出谁在哪句说了什么</li>
              <li>访谈素材，得先看一遍再剪</li>
            </ul>
            <div className="cv-col-tip">
              先问一句：这部片子，我会不会回看第二遍？
            </div>
            <p className="cv-col-note">共同点：片子长，你只关心其中几段。</p>
          </div>

          <div className="cv-col right">
            <h3>别装</h3>
            <ul>
              <li>只想要字幕 —— 直接转文字更快</li>
              <li>要分析镜头语言、语气、情绪 —— 那层在付费版</li>
            </ul>
            <div className="cv-col-tip">
              免费版只做「看见」，不做「理解」。
            </div>
            <p className="cv-col-note">屏幕上的小字也要手动调大帧宽，否则读不出来。</p>
          </div>

          <div className="cv-foryou-sum">
            判断就一句：这部片子，你会不会回看、要不要定位到第几秒？会，装；只读一遍，别装。
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          免费版做的是「看见」：关键帧 + 带时间戳的字幕
        </p>
        <span className="cv-src">README 适用范围与限制 · 付费版价格与效果不在本期评价范围 · 2026-12-06</span>
      </div>
    </div>
  );
}
