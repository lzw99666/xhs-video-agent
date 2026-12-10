import { BrowserWindow, DocStack, FolderTree, ListStack, Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../ep09.css";

const SCALE = [
  { label: "100 个长任务", value: "真实会诊改写" },
  { label: "21 个专科", value: "心血管 · 内分泌 · 肿瘤…" },
  { label: "平均 27 次工具调用", value: "一个任务" },
];

const SYSTEMS = ["电子病历", "保险门户 A", "保险门户 B", "传真"];

/** 03 · 怎么测 —— 两套基准：规模、系统、评分方式 */
export default function How({ step }: ChapterStepProps) {
  return (
    <div className="e9-scene stage-3band">
      <div className="band-top e9-top">
        <div className="e9-kicker">方法</div>
        {step === 0 ? (
          <h2 className="e9-h2">
            两套<em>基准</em>，就是两套标准题
          </h2>
        ) : step === 1 ? (
          <h2 className="e9-h2">
            A · <em>一百个</em>长任务
          </h2>
        ) : step === 2 ? (
          <h2 className="e9-h2">
            B · 医院<em>后台</em>
          </h2>
        ) : (
          <h2 className="e9-h2">
            只认<em>系统里</em>发生的事
          </h2>
        )}
      </div>

      <div className="band-main viz-fill">
        {step === 0 ? (
          <div className="e9-pair">
            <ListStack
              items={[{ label: "A · 临床长任务" }, { label: "B · 医院后台" }]}
              activeIndex={0}
            />
            <DocStack label="标准题" />
          </div>
        ) : step === 1 ? (
          <ListStack items={SCALE} activeIndex={2} />
        ) : step === 2 ? (
          <FolderTree items={SYSTEMS} activeIndex={3} />
        ) : (
          <div className="e9-hero">
            <BrowserWindow url="保险门户 · 提交记录" highlight={1} />
            <div className="e9-overlay">
              <Magnifier label="系统里多出的那一行" />
            </div>
          </div>
        )}
      </div>

      <div className="band-foot e9-foot">
        <span>
          {step === 0
            ? "一个考临床，一个考行政"
            : step === 1
              ? "整份卷子拆成 670 个检查点"
              : step === 2
                ? "135 个任务 · 1698 个检查点"
                : "写得多漂亮不算，单子有没有下才算"}
        </span>
        <span className="e9-src">
          {step === 1 ? "arXiv:2605.02240" : step === 2 ? "arXiv:2604.09937" : "Stanford HAI · 2026-10-19"}
        </span>
      </div>
    </div>
  );
}
