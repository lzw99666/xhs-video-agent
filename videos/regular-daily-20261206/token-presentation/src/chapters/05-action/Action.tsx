import { ListStack, Magnifier, Terminal } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

const TASKS = ["数某个字母出现几次", "把单词倒着拼", "数一段话有几个汉字", "问它第三个字符是什么"];
const LETTERS = ["s", "t", "r", "a", "w", "b", "e", "r", "r", "y"];
const R_INDEX = new Set([2, 7, 8]);

export default function ActionChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac scene stage-3band">
        <div className="band-top ac-top">
          <div className="kicker">翻车名单</div>
          <h2 className="ac-h2">
            凡是需要<span className="ac-em">看字</span>的活
          </h2>
        </div>

        <div className="band-main">
          <div className="ac-tasks">
            <div className="ac-grid">
              {TASKS.map((t, i) => (
                <div className="ac-task" style={{ animationDelay: `${300 + i * 220}ms` }} key={t}>
                  <span className="ac-task-badge">要开箱</span>
                  <span className="ac-task-t">{t}</span>
                  <span className="ac-task-n">{String(i + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
            <div className="ac-tasks-foot">
              <Magnifier className="ac-mag" label="箱内" />
              <span className="ac-tasks-note">这些活，它都在猜箱子里有什么</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">字符级任务清单 · 来自论文与分词原理的同一结论</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ac scene stage-3band">
        <div className="band-top ac-top">
          <div className="kicker">修法一</div>
          <h2 className="ac-h2">
            先拆开，<span className="ac-em">再数</span>
          </h2>
        </div>

        <div className="band-main">
          <div className="ac-fix1">
            <div className="ac-rail">
              {LETTERS.map((ch, i) => (
                <span
                  className={"ac-tile" + (R_INDEX.has(i) ? " ac-tile--r" : "")}
                  style={{ animationDelay: `${200 + i * 110}ms` }}
                  key={i}
                >
                  {ch}
                  {R_INDEX.has(i) ? <em className="ac-cut" /> : null}
                </span>
              ))}
            </div>
            <div className="ac-fix1-note">
              <span className="ac-fix1-k label-mono">怎么问</span>
              <span className="ac-fix1-v">“先把每个字母拆开写出来，再数”</span>
              <span className="ac-fix1-s">改一句提问就行，不用装任何工具</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">让它把每个字母单独写出来，一个一个划</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="ac scene stage-3band">
        <div className="band-top ac-top">
          <div className="kicker">修法二 · 更稳</div>
          <h2 className="ac-h2">
            让<span className="ac-em">代码</span>去数
          </h2>
        </div>

        <div className="band-main">
          <div className="ac-fix2">
            <Terminal
              className="ac-terminal"
              title="python"
              lines={['word = "strawberry"', 'word.count("r")', "→ 3"]}
            />
            <div className="ac-fix2-note">
              <span className="ac-fix2-k">模型只负责报数</span>
              <span className="ac-fix2-v">不负责数</span>
              <span className="ac-fix2-s">代码能看见每一个字母，它不用猜</span>
            </div>
          </div>
        </div>

        <div className="band-foot">
          <span className="label-mono">一行 count，把结果交给解释器</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ac scene stage-3band">
      <div className="band-top ac-top">
        <div className="kicker">分工</div>
        <h2 className="ac-h2">
          记住这一条<span className="ac-em">就够</span>
        </h2>
      </div>

      <div className="band-main">
        <div className="ac-rule">
          <ListStack
            className="ac-stack"
            activeIndex={1}
            items={[
              { label: "能交给工具的", value: "交给工具" },
              { label: "只能问模型的", value: "先拆字母" },
              { label: "懂意思的活", value: "留给模型" },
            ]}
          />
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">看字的活 → 工具 ｜ 讲意思的活 → 模型</span>
      </div>
    </div>
  );
}
