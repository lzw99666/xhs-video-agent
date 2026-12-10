import type { ChapterStepProps } from "../../registry/types";
import cmdShot from "../../assets/cmd.png";
import "../chapters.css";

/**
 * 03 · install（1 拍）
 *   三条命令（pip / ffmpeg / crv）+ 产物文件夹四行 + README 命令原文条。
 *   终端用 HTML 画（viz 的 Terminal 在深色主题会反成白底，见 ep09 踩坑）。
 */
export default function InstallChapter({ step }: ChapterStepProps) {
  if (step !== 0) return null;
  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">工具叫 claude-real-video · 短名 crv</div>
        <h2 className="cv-h2">
          三条命令 · 换一个<em>文件夹</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="cv-install">
          <div className="cv-term">
            <div className="cv-term-bar">
              <i />
              <i />
              <i />
              <span>~</span>
            </div>
            <div className="cv-term-body">
              <span className="cv-term-cmd">
                <b>$</b> pip install "claude-real-video[whisper]"
              </span>
              <span className="cv-term-out">Collecting… ✓ 3 packages installed</span>
              <span className="cv-term-out">✓ faster-whisper · yt-dlp · pillow</span>
              <span className="cv-term-cmd">
                <b>$</b> winget install Gyan.FFmpeg
              </span>
              <span className="cv-term-out">✓ ffmpeg / ffprobe ready</span>
              <span className="cv-term-cmd">
                <b>$</b> crv <em>"&lt;视频链接&gt;"</em>
              </span>
              <span className="cv-term-out">→ 抽帧 + 去重 + 转写，全程本机</span>
            </div>
          </div>

          <div className="cv-folder">
            <div className="cv-folder-head">crv-out/</div>
            <ul>
              <li>frames/*.jpg</li>
              <li>frames.json · 每帧时间戳</li>
              <li>transcript.txt · 字幕</li>
              <li>MANIFEST.txt · 清单</li>
            </ul>
            <p className="cv-folder-note">不需要 API key · 不上传云端</p>
          </div>

          <div className="cv-cmdstrip">
            <img src={cmdShot} alt="README 里 crv 命令与产物说明原文" />
          </div>

          <div className="cv-tools" style={{ gridColumn: "1 / span 2" }}>
            <span className="cv-chip">Python 3.10+</span>
            <span className="cv-chip">macOS</span>
            <span className="cv-chip">Windows</span>
            <span className="cv-chip">Linux</span>
            <span className="cv-chip on">不需要 API key</span>
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          装完一行 crv 接链接 · 帧、时间戳、字幕、清单，一次全给你
        </p>
        <span className="cv-src">README Install / Usage 实截 · 2026-12-06</span>
      </div>
    </div>
  );
}
