import type { ChapterStepProps } from "../../registry/types";
import { Magnifier } from "../../components/viz";
import runjsNode from "../../assets/runjs-node2.png";
import "../chapters.css";

const PORTS = ["3000", "3001", "3002", "5173", "8080", "8000", "4200", "5000", "9000", "1234"];

/**
 * 06 · skill23（2 拍）
 *   1 先探本机在跑什么：10 个端口逐个敲，5173 亮
 *   2 跑得起来才算数：run.js 的 NODE_PATH 真截 + 可见浏览器小窗
 */
export default function Skill23Chapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pw-scene stage-3band">
        <div className="band-top pw-top">
          <div className="pw-kicker">第二条</div>
          <h2 className="pw-h2">
            先看你在跑什么 · <em>敲十扇门</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="pw-fill pw-ports">
            <div className="pw-port-grid">
              {PORTS.map((p, i) => (
                <div key={p} className={`pw-port ${p === "5173" ? "on" : ""}`} style={{ animationDelay: `${0.4 + i * 0.45}s` }}>
                  <span>localhost:</span>
                  <b>{p}</b>
                </div>
              ))}
            </div>

            <div className="pw-found">
              <span>敲到就用</span>
              <b>http://localhost:5173</b>
            </div>

            <div className="pw-port-viz">
              <Magnifier label="扫到就停" />
            </div>
          </div>
        </div>

        <div className="band-foot pw-foot">
          <p>
            <span className="pw-dot" />
            每个等 500 毫秒 · 扫到就直接用，不用你报地址
          </p>
          <span className="pw-src">lib/helpers.js `detectDevServers` · 2026-12-08 实读源码</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pw-scene stage-3band">
      <div className="band-top pw-top">
        <div className="pw-kicker">第三条</div>
        <h2 className="pw-h2">
          跑得起来才算数 · <em>而且看得见</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="pw-fill pw-run">
          <div className="pw-codewrap">
            <div className="pw-frame pw-frame-node">
              <img src={runjsNode} alt="run.js 的 NODE_PATH 行实截" />
            </div>
            <div className="pw-markbar">
              <span>依赖从这个目录找 → 不再缺包</span>
            </div>
          </div>

          <div className="pw-runfoot">
            <p className="pw-runcap">
              <b>第 41 行</b>
              <span>依赖从这里找 · 脚本不再缺包</span>
            </p>
            <div className="pw-mini">
              <div className="pw-mini-bar">
                <i />
                <i />
                <i />
              </div>
              <div className="pw-mini-body">
                <div className="pw-mini-cursor" />
                <div className="pw-mini-click" />
              </div>
              <span className="pw-mini-tag">可见浏览器</span>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot pw-foot">
        <p>
          <span className="pw-dot" />
          脚本统一走那个执行器 · headless 默认关，你能看着它点
        </p>
        <span className="pw-src">run.js 第 41 行 + README「Configuration」· 2026-12-08 实截</span>
      </div>
    </div>
  );
}
