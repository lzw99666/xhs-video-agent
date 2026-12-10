import type { ChapterStepProps } from "../../registry/types";
import { DocStack, ListStack } from "../../components/viz";

/** 02 · 它为什么白装 */
export default function What({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="stage-3band">
        <div className="band-top">
          <span className="g-kicker">技能 = 一份说明书</span>
          <span className="g-spacer" />
          <span className="g-mono">53 files</span>
        </div>
        <div className="band-main">
          <div className="g-split">
            <div style={{ position: "relative", height: 660 }}>
              <div className="viz-fill">
                <DocStack label="53 份 · 全都在这儿" />
              </div>
            </div>
            <div className="g-quote-card">
              <span className="g-quote-tag">每份的第一行</span>
              <p className="g-quote-en">when the user wants…</p>
              <p className="g-quote-cn">什么时候，该用我。</p>
            </div>
          </div>
        </div>
        <div className="band-foot">
          <p className="g-foot-note">
            模型不会读完 53 份 —— <strong>它只读每份开头那一句</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">白装，不是写得差</span>
        <span className="g-spacer" />
        <span className="g-mono">3 种可能</span>
      </div>
      <div className="band-main">
        <div style={{ position: "relative", width: "100%", height: 820 }}>
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "技能本身写得差", value: "少见" },
                { label: "开头那句没写到点上", value: "常见" },
                { label: "该翻的时候没想起来", value: "结果" },
              ]}
              activeIndex={1}
            />
          </div>
        </div>
      </div>
      <div className="band-foot">
        <p className="g-foot-note">
          <strong>它没想起来，就等于没装。</strong>
        </p>
      </div>
    </div>
  );
}
