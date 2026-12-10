import { BrowserWindow, ListStack, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x11.css";

/** 02 · 主体一：文档交给 markitdown（5 步） */
export default function Part1({ step }: ChapterStepProps) {
  return (
    <div className="x11-scene stage-3band">
      <div className="band-top x11-top">
        <div className="x11-kick">文档 · 02</div>
        <h2 className="x11-h">
          {step === 0 ? (
            <>第一个 · <em>markitdown</em></>
          ) : step === 1 ? (
            <>它吃这些格式</>
          ) : step === 2 ? (
            <>装：一行</>
          ) : step === 3 ? (
            <>跑：也是一行</>
          ) : (
            <>它还你什么</>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <BrowserWindow url="GitHub · microsoft/markitdown" highlight={0} />
        ) : step === 1 ? (
          <ListStack
            items={[
              { label: "PDF" },
              { label: "Word" },
              { label: "PPT" },
              { label: "Excel" },
            ]}
            activeIndex={0}
          />
        ) : step === 2 ? (
          <div className="x11-term-panel">
            <Terminal
              title="shell · 装"
              lines={["pip install 'markitdown[all]'"]}
            />
            <div className="x11-term-note">
              <span>
                → 装完，终端里就多了一个命令：<b>markitdown</b>
              </span>
              <span>→ 只装一次</span>
            </div>
          </div>
        ) : step === 3 ? (
          <div className="x11-term-panel">
            <Terminal
              title="shell · 跑"
              lines={["markitdown 报告.pdf -o 报告.md"]}
            />
            <div className="x11-term-note">
              <span>
                → 当前文件夹里多出一个 <b>报告.md</b>
              </span>
              <span>→ 打开就是标题、列表、表格</span>
            </div>
          </div>
        ) : (
          <ListStack
            items={[{ label: "标题" }, { label: "列表" }, { label: "表格" }]}
            activeIndex={0}
          />
        )}
      </div>

      <div className="band-foot x11-foot">
        <span>
          {step === 0
            ? "微软开源 · MIT"
            : step === 1
              ? "图片里的字也能试着抽"
              : step === 2
                ? "Python 3.10 起"
                : step === 3
                  ? "-o 就是写到哪个文件"
                  : "保住结构，比纯复制强"}
        </span>
        <span className="x11-src">
          {step >= 2 ? "PyPI · markitdown" : "github.com/microsoft/markitdown"}
        </span>
      </div>
    </div>
  );
}
