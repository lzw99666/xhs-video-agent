import { Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../chapters.css";

/**
 * 06 · skill23（2 拍）
 *   1 看过的都记着：搜一个词 → 命中的视频 / 秒数 / 原话（本地索引抽屉）
 *   2 挂成 MCP：一行命令 + 三个客户端 chip + 五个工具
 */
export default function Skill23Chapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cv-scene stage-3band">
        <div className="band-top cv-top">
          <div className="cv-kicker">crv-ask · 本地索引</div>
          <h2 className="cv-h2">
            看过的都<em>记着</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="cv-memory">
            <div>
              <div className="cv-searchbox">
                <i />
                <span>定价</span>
              </div>
              <div className="cv-hit">
                <b>lecture-08.mp4 · 12:40</b>
                <p>「这个套餐按调用量算，超了才加钱。」</p>
              </div>
              <div className="cv-hit">
                <b>meeting-12.mp4 · 08:05</b>
                <p>「定价这一块，下周再对一次。」</p>
              </div>
              <div className="cv-hit">
                <b>talk-03.mp4 · 21:30</b>
                <p>「成本压不下来，定价就没空间。」</p>
              </div>
              <div className="cv-tools" style={{ marginTop: 6 }}>
                <span className="cv-chip on">本地 SQLite</span>
                <span className="cv-chip">跨所有看过的视频</span>
                <span className="cv-chip">中文可搜</span>
              </div>
            </div>

            <div>
              <div style={{ height: 280 }}>
                <Magnifier />
              </div>
              <p className="cv-drawer-cap">本地索引 · 4 条命中</p>
              <div className="cv-drawer">
                <div className="on">lecture-08 · 定价</div>
                <div>lecture-08 · 套餐</div>
                <div>meeting-12 · 报价</div>
                <div>talk-03 · 成本</div>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot cv-foot">
          <p>
            <span className="cv-dot" />
            回你哪个视频、第几秒、原话 · 索引不上传
          </p>
          <span className="cv-src">README · crv-ask / trigram + 子串兜底 · 2026-12-06</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cv-scene stage-3band">
      <div className="band-top cv-top">
        <div className="cv-kicker">MCP server · 一行挂上</div>
        <h2 className="cv-h2">
          在 Claude 里直接说
          <br />
          <em>看这个视频</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="cv-mcp">
          <div className="cv-mcp-term">
            <div className="cv-term-bar">
              <i />
              <i />
              <i />
              <span>~</span>
            </div>
            <div className="cv-term-body">
              <span className="cv-term-cmd">
                <b>$</b> pip install "claude-real-video[mcp]"
              </span>
              <span className="cv-term-cmd">
                <b>$</b> claude mcp add crv -- crv-mcp
              </span>
              <span className="cv-term-cmd" style={{ color: "var(--text-mute)" }}>
                ✓ crv connected · 5 tools
              </span>
              <div className="cv-mcp-out">
                你：看这个视频 https://…
                <br />→ 已取 26 帧 · 字幕 214 句 · 3 张九宫格
                <br />→ frames/ + frames.json + transcript.txt + MANIFEST.txt
              </div>
            </div>
          </div>

          <div>
            <div className="cv-tools" style={{ marginBottom: 14 }}>
              <span className="cv-chip on">Claude Code</span>
              <span className="cv-chip on">Cursor</span>
              <span className="cv-chip on">Claude Desktop</span>
            </div>
            <div className="cv-tools">
              <span className="cv-chip">看视频</span>
              <span className="cv-chip">取帧</span>
              <span className="cv-chip">搜记忆</span>
              <span className="cv-chip">列已看</span>
              <span className="cv-chip">取字幕</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot cv-foot">
        <p>
          <span className="cv-dot" />
          挂上之后不用记命令 · 一句话它就自己去取帧、读字幕
        </p>
        <span className="cv-src">README · MCP server（5 个工具）· 2026-12-06</span>
      </div>
    </div>
  );
}
