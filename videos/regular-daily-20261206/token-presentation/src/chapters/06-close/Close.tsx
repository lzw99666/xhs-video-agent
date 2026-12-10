import { MaskReveal } from "../../components/MaskReveal";
import { Magnifier } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Close.css";

const LETTERS = ["s", "t", "r", "a", "w", "b", "e", "r", "r", "y"];
const R_INDEX = new Set([2, 7, 8]);

export default function CloseChapter({ step }: ChapterStepProps) {
  if (step !== 0) return null;
  return (
    <div className="cl scene stage-3band">
      <div className="band-top cl-top">
        <div className="kicker">下次它再数错</div>
      </div>

      <div className="band-main">
        <div className="cl-wrap">
          <div className="cl-letters">
            {LETTERS.map((ch, i) => (
              <span className={"cl-tile" + (R_INDEX.has(i) ? " cl-tile--r" : "")} key={i}>
                {ch}
              </span>
            ))}
          </div>
          <div className="cl-boxes">
            {["302", "1618", "19772"].map((id) => (
              <span className="cl-box" key={id}>
                {id}
              </span>
            ))}
            <Magnifier className="cl-mag" label="箱内" />
          </div>
          <div className="cl-line">
            <MaskReveal show duration={900}>
              <span>它在数箱子，</span>
            </MaskReveal>
            <MaskReveal show delay={420} duration={900}>
              <span className="cl-em">不是数字母</span>
            </MaskReveal>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <span className="label-mono">AI 这么大，一次啃一口</span>
      </div>
    </div>
  );
}
