import type { ChapterStepProps } from "../../registry/types";
import { ListStack } from "../../components/viz";

/** 02 · 为什么搜不到 */
export default function What({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">一个页面，两个读者</span>
          <span className="g-spacer" />
          <span className="g-mono">index.html</span>
        </div>
        <div className="band-main">
          <div className="g-stack">
            <div className="g-two" style={{ gap: 24 }}>
              <div className="g-panel">
                <h4>人看到的</h4>
                <div style={{ position: "relative", width: "100%", aspectRatio: "0.72" }}>
                  <div className="viz-fill">
                    <ListStack
                      items={[{ label: "标题" }, { label: "按钮" }, { label: "图片" }]}
                      activeIndex={2}
                    />
                  </div>
                </div>
              </div>
              <div className="g-panel" style={{ borderColor: "var(--accent)" }}>
                <h4>机器读到的</h4>
                <div className="g-stack" style={{ gap: 14, justifyContent: "flex-start" }}>
                  <div className="g-codepill" style={{ fontSize: 30 }}>{`{ "@type": "Organization",`}</div>
                  <div className="g-codepill" style={{ fontSize: 30 }}>{`  "name": "你的站",`}</div>
                  <div className="g-codepill" style={{ fontSize: 30 }}>{`  "founder": { … },`}</div>
                  <div className="g-codepill" style={{ fontSize: 30 }}>{`  "sameAs": [ … ] }`}</div>
                  <p className="g-foot-note" style={{ marginTop: 8 }}>
                    这段叫结构化数据 —— 写在页面里、只给机器看的成分表
                  </p>
                </div>
              </div>
            </div>
            <div className="g-chips">
              <span className="g-chip">人看得见的：文字、按钮、图</span>
              <span className="g-chip on">机器读到的：这几行字段</span>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            Google 官方定义：结构化数据是「页面信息的标准化描述格式」，推荐 JSON-LD 写法
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">AI 只交了左半份</span>
        <span className="g-spacer" />
        <span className="g-mono">half-page</span>
      </div>
      <div className="band-main">
        <div className="g-split" style={{ alignItems: "stretch" }}>
          <div className="g-stack" style={{ gap: 18, justifyContent: "center" }}>
            {["> 帮我做一个落地页", "✓ 写好了：HTML + CSS", "✓ 手机上也好看了", "… 然后呢？"].map((t, i) => (
              <div
                key={t}
                className="g-codepill"
                style={{
                  fontSize: 32,
                  borderLeftColor: i === 3 ? "var(--gh-red)" : "var(--accent)",
                  color: i === 3 ? "var(--gh-red)" : "var(--text-2)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div className="g-negs is-col">
            <div className="g-neg">
              <span className="g-neg-title">结构化数据</span>
              <span className="g-neg-sub">这页是什么、谁写的</span>
            </div>
            <div className="g-neg">
              <span className="g-neg-title">站点地图</span>
              <span className="g-neg-sub">全站有哪些页，一张清单</span>
            </div>
            <div className="g-neg">
              <span className="g-neg-title">正式地址</span>
              <span className="g-neg-sub">同一个页面只认一个网址</span>
            </div>
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          它按「看起来对不对」写，不按「机器认不认」写 —— <strong>不是你内容差</strong>
        </p>
      </div>
    </div>
  );
}
