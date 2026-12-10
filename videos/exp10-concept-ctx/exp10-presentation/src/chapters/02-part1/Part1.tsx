import { BrowserWindow, ListStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/** 02 · 主体一：窗口是一道硬上限（5 步） */
export default function Part1({ step }: ChapterStepProps) {
  return (
    <div className="x10-scene stage-3band">
      <div className="band-top x10-top">
        <div className="x10-kick">上限 · 02</div>
        <h2 className="x10-h">
          {step === 0 ? (
            <>这个上限叫<em>上下文窗口</em></>
          ) : step === 1 ? (
            <>单位叫 <em>token</em></>
          ) : step === 2 ? (
            <>窗口算的不只是你的字</>
          ) : step === 3 ? (
            <>官方文档写得很直白</>
          ) : (
            <>装不下，就直接<em>截掉</em></>
          )}
        </h2>
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <PipelineFlow steps={["一次请求", "能塞进去的字数"]} activeIndex={1} />
        ) : step === 1 ? (
          <ListStack
            items={[
              { label: "一个词", value: "1 个 token" },
              { label: "一个标点", value: "1 个 token" },
            ]}
            activeIndex={0}
          />
        ) : step === 2 ? (
          <PipelineFlow
            steps={["你输入的字", "它写出的回答", "它思考的步骤"]}
            activeIndex={2}
          />
        ) : step === 3 ? (
          <BrowserWindow url="docs · context window" highlight={1} />
        ) : (
          <ListStack
            items={[
              { label: "第 1 段", value: "保留" },
              { label: "第 2 段", value: "保留" },
              { label: "第 3 段", value: "保留" },
              { label: "第 4 段", value: "被截掉" },
            ]}
            activeIndex={3}
          />
        )}
      </div>

      <div className="band-foot x10-foot">
        <span>
          {step === 0
            ? "就是它一次能看见的全部"
            : step === 1
              ? "切字的最小单位"
              : step === 2
                ? "三样一起占预算"
                : step === 3
                  ? "那个数 = 输入 + 输出 + 推理"
                  : "不排队，直接没有"}
        </span>
        <span className="x10-src">
          {step === 3
            ? "OpenAI Docs · Managing the context window"
            : "来源：OpenAI Docs / 智谱开放文档"}
        </span>
      </div>
    </div>
  );
}
