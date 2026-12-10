import { CardGrid, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac scene stage-3band">
        <div className="band-top ac-top">
          <div className="kicker">三个信号</div>
          <h2 className="ac-h2">
            这样就是<span className="ac-em">撞了顶</span>
          </h2>
        </div>

        <div className="band-main ac-main">
          <ListStack
            items={[
              { label: "结尾没有标点", value: "断" },
              { label: "括号没收口", value: "缺" },
              { label: "说继续，能接上", value: "接" },
            ]}
            activeIndex={2}
          />
        </div>

        <div className="band-foot">
          <span className="label-mono">三个同时命中，基本就是撞顶</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ac scene stage-3band">
      <div className="band-top ac-top">
        <div className="kicker">也三招</div>
        <h2 className="ac-h2">
          把完整结果<span className="ac-em">要回来</span>
        </h2>
      </div>

      <div className="band-main ac-main ac-main--cards">
        <CardGrid
          items={["说「继续」", "先给目录，再分段要", "代码按文件要"]}
          cols={1}
          activeIndex={2}
        />
        <div className="ac-copy">
          <div className="ac-copy-row"><span>继续</span></div>
          <div className="ac-copy-row"><span>先给目录，再按章节写</span></div>
          <div className="ac-copy-row"><span>先给文件清单，再一个个写</span></div>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">下面三句，照抄就能用</span>
      </div>
    </div>
  );
}
