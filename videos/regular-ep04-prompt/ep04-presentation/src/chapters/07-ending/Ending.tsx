import "../../chapters/gh-common.css";

export default function EndingChapter() {
  return (
    <div className="gh-scene">
      <div className="gh-center" style={{ flex: 1 }}>
        <h1 className="big">踩完三个坑<br />就<span className="hl">入门了</span></h1>
        <p className="sub" style={{ marginTop: 26 }}>
          我是 Ziv，AI 这么大，一次啃一口。
        </p>
        <div className="gh-badges" style={{ marginTop: 30, justifyContent: "center" }}>
          <span className="gh-badge">下期：<b>Agent</b></span>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
