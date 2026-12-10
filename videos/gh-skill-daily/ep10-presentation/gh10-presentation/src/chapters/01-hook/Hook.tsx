import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 01 · hook（2 拍）
 *   1 观众亲手做过的动作：视频卡停在 8:12 + 一句「我看不了视频」+ 支持类型清单（无视频）
 *   2 拆成两样：12 格胶片亮 6 格 + 两张卡（画面变了的帧 / 带时间戳的字幕）
 */
export default function HookChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cv-scene stage-3band">
        <div className="band-top cv-top">
          <div className="cv-kicker">SKILL 日报 · 第 10 期</div>
          <h1 className="cv-h1">
            问它第八分钟
            <br />
            它说<span style={{ color: "var(--neg)" }}>看不了视频</span>
          </h1>
        </div>

        <div className="band-main">
          <div className="cv-hook1">
            <div className="cv-video">
              <div className="cv-video-thumb">
                <div className="cv-slide">
                  <b>第 8 分钟 · 定价模型</b>
                  <u />
                  <u />
                  <u />
                </div>
                <div className="cv-video-play" />
                <span className="cv-video-tag">MP4</span>
                <span className="cv-video-time">08:12</span>
              </div>
              <div className="cv-video-bar">
                <span>lecture.mp4</span>
                <div className="cv-video-rail">
                  <i />
                  <b />
                </div>
                <span>12:40</span>
              </div>
            </div>

            <div className="cv-bubble-row">
              <div className="cv-chat">
                <div className="cv-msg user">第八分钟讲了什么？</div>
                <div className="cv-msg ai">
                  我<span>看不了视频</span>。
                </div>
              </div>
              <div className="cv-refuse">
                <p className="q">官方支持的上传类型</p>
                <p className="a">
                  PDF · 图片 · 表格
                  <br />
                  <span>清单里没有视频</span>
                </p>
                <p className="q">所以它只能读字和图，读不到画面。</p>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot cv-foot">
          <p>
            <span className="cv-dot" />
            不是它偷懒 · 是模型这一端根本没有视频入口
          </p>
          <span className="cv-src">Anthropic 帮助中心《将文件上传到 Claude》· 2026-12-06 检索</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">能看 · 先把它拆开</div>
        <h2 className="cv-h2">
          拆成两样东西 · <em>再喂进去</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="cv-hook2">
          <div className="cv-film">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`cv-cell ${i % 2 === 0 ? "lit" : "gone"}`}
              />
            ))}
          </div>
          <div className="cv-twocards">
            <div className="cv-mini">
              <div className="cv-mini-frames">
                <i />
                <i />
                <i />
              </div>
              <b>画面变了的帧</b>
              <span>只留换画面的那几张，重复的删掉</span>
            </div>
            <div className="cv-mini">
              <div className="cv-mini-time">00:12 · 这一段在讲定价</div>
              <b>带时间戳的字幕</b>
              <span>他说的每一句，都标着第几秒</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          十二格里只留六格 · 剩下的都是同一画面的重复
        </p>
        <span className="cv-src">机制：ffmpeg 场景检测 + Whisper 转写 · 2026-12-06 核对 README</span>
      </div>
    </div>
  );
}
