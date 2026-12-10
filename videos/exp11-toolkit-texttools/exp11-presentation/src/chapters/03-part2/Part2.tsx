import { BrowserWindow, DocStack, Magnifier, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/** 03 · 主体二：网页交给 trafilatura（5 步） */
export default function Part2({ step }: ChapterStepProps) {
  return (
    <div className="x11-scene stage-3band">
      <div className="band-top x11-top">
        <div className="x11-kick">网页 · 03</div>
        <h2 className="x11-h">
          {step === 0 ? (
            <>第二个 · <em>trafilatura</em></>
          ) : step === 1 ? (
            <>它只留<em>正文</em></>
          ) : step === 2 ? (
            <>装：一行</>
          ) : step === 3 ? (
            <>跑：跟一个网址</>
          ) : (
            <>顺手给你三样</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <BrowserWindow url="一篇文章 · 整页" highlight={1} />
        ) : step === 1 ? (
          <Magnifier label="菜单、评论、推荐位都扔掉" />
        ) : step === 2 ? (
          <div className="x11-term-panel">
            <Terminal title="shell · 装" lines={["pip install trafilatura"]} />
            <div className="x11-term-note">
              <span>
                → 装完，终端里多了一个命令：<b>trafilatura</b>
              </span>
              <span>→ 依赖很少，装得很快</span>
            </div>
          </div>
        ) : step === 3 ? (
          <div className="x11-term-panel">
            <Terminal
              title="shell · 跑"
              lines={['trafilatura -u "https://example.org/article"']}
            />
            <div className="x11-term-note">
              <span>
                → 正文<b>直接打印</b>在屏幕上
              </span>
              <span>→ 不带导航、不带广告</span>
            </div>
          </div>
        ) : (
          <DocStack label="标题 · 作者 · 日期" />
        )}
      </div>

      <div className="band-foot x11-foot">
        <span>
          {step === 0
            ? "导航、广告、推荐位全在里面"
            : step === 1
              ? "正文被单独捞出来"
              : step === 2
                ? "没有多余依赖"
                : step === 3
                  ? "默认就打印纯文本"
                  : "做笔记够用了"}
        </span>
        <span className="x11-src">
          {step >= 2 ? "PyPI / 官方文档 · trafilatura" : "trafilatura.readthedocs.io"}
        </span>
      </div>
    </div>
  );
}
