import { Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import numbersShot from "../../assets/numbers.png";
import "../chapters.css";

/**
 * 05 · skill1（2 拍）
 *   1 README 原文条（58 秒片段）+ 58 → 26 → 3 数字链 + 三张九宫格
 *   2 只切一段（1:30–2:00 高亮窗）+ 告诉它找什么（--why）+ 放大镜
 */
export default function Skill1Chapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cv-scene stage-3band">
        <div className="band-top cv-top">
          <div className="cv-kicker">结构看完 · 挑帧到底准不准</div>
          <h2 className="cv-h2">
            五十八秒 · 只留<em>二十六张</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="cv-chain">
            <div className="cv-numstrip">
              <img src={numbersShot} alt="README 原文：58 秒固定 1fps 是 58 帧，crv 只留 26 帧" />
            </div>

            <div className="cv-seq">
              <div className="cv-seq-item">
                <b>58</b>
                <span>按秒抽</span>
              </div>
              <div className="cv-seq-arrow">→</div>
              <div className="cv-seq-item hero">
                <b>26</b>
                <span>只留变化</span>
              </div>
              <div className="cv-seq-arrow">→</div>
              <div className="cv-seq-item">
                <b>3</b>
                <span>张九宫格</span>
              </div>
            </div>

            <div className="cv-grids">
              {[0, 1, 2].map((g) => (
                <div className="cv-9" key={g}>
                  {Array.from({ length: 9 }).map((_, i) => (
                    <i key={i} />
                  ))}
                </div>
              ))}
            </div>

            <div className="cv-chain-cards">
              <div>
                <b>58</b>
                <span>固定 1 fps：一秒一张，全留</span>
              </div>
              <div>
                <b>26</b>
                <span>去重：同一画面只留一张</span>
              </div>
              <div className="on">
                <b>3</b>
                <span>压成九宫格：顺着读，不散</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot cv-foot">
          <p>
            <span className="cv-dot" />
            九宫格是按顺序的九张 · 模型顺着读，不是散图
          </p>
          <span className="cv-src">README 原文 Same 58-second clip … · 2026-12-06 实截</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">只切一段 · 或者告诉它找什么</div>
        <h2 className="cv-h2">
          按<em>目的</em>看 · 不是泛泛总结
        </h2>
      </div>

      <div className="band-main">
        <div className="cv-cut">
          <div className="cv-timeline">
            <div className="cv-tl-head">
              <span>整段 8:12 · 492 秒</span>
              <span>每格约 20 秒</span>
            </div>
            <div className="cv-tl-cells">
              {Array.from({ length: 24 }).map((_, i) => (
                <i key={i} className={i >= 5 && i <= 7 ? "on" : ""} />
              ))}
            </div>
            <div className="cv-timeline-rail">
              <div className="cv-timeline-win">
                <span>1:30 – 2:00</span>
              </div>
            </div>
            <div className="cv-timeline-marks">
              <span>0:00</span>
              <span>4:06</span>
              <span>8:12</span>
            </div>
            <p className="cv-tl-foot">蓝色三格 = 你要的那 30 秒，其余整段跳过。</p>
          </div>

          <div className="cv-ask-row">
            <div className="cv-magbox" style={{ height: 300 }}>
              <Magnifier label="按目的找" />
            </div>
            <div>
              <div className="cv-ask">
                <span>只跑这一段</span>
                <b>--from 90 --to 120</b>
                <p>90 秒到 120 秒 · 别的地方不碰</p>
              </div>
              <div className="cv-ask" style={{ marginTop: 14, borderColor: "var(--rule)" }}>
                <span>告诉它你要找什么</span>
                <b>--why "这一段在讲定价"</b>
                <p>它会盯着定价相关的画面和句子</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          一段八分钟的视频，你只关心其中三十秒，就不用整段喂
        </p>
        <span className="cv-src">README · 时间窗与 --why 参数 · 2026-12-06</span>
      </div>
    </div>
  );
}
