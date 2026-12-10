import type { ChapterStepProps } from "../../registry/types";
import "../../chapters/gh-common.css";

export default function CountChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="gh-scene">
        <div className="gh-window">
          <div className="gh-bar">
            <span className="gh-dots"><i></i><i></i><i></i></span>
            <span className="gh-repo">想知道切了多少</span>
          </div>
          <div className="gh-body">
            <div className="kicker">方法一</div>
            <h1 className="hero">官方 <span className="hl">Tokenizer</span></h1>
            <p className="lead" style={{ marginTop: 22 }}>
              在线工具，粘一段文字，立刻看到切成了几个 Token。
            </p>
          </div>
        </div>
        <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
      </div>
    );
  }

  // step 1 — 方法二
  return (
    <div className="gh-scene">
      <div className="gh-window">
        <div className="gh-bar">
          <span className="gh-dots"><i></i><i></i><i></i></span>
          <span className="gh-repo">方法二 · 写代码调 API</span>
        </div>
        <div className="gh-body">
          <div className="kicker">返回里的 usage 字段</div>
          <div className="gh-term" style={{ marginTop: 6 }}>
            <span className="pr">"usage"</span>: {"{"}
            <br />
            &nbsp;&nbsp;<span className="cmd">"prompt_tokens"</span>: <span className="c">123</span>,
            <br />
            &nbsp;&nbsp;<span className="cmd">"completion_tokens"</span>: <span className="c">45</span>
            <br />
            {"}"}
          </div>
          <p className="lead" style={{ marginTop: 18 }}>
            输入、输出花了多少 Token，写得清清楚楚。
          </p>
        </div>
      </div>
      <div className="gh-foot"><span>AI 自学笔记</span><span className="ep">Ziv学AI</span></div>
    </div>
  );
}
