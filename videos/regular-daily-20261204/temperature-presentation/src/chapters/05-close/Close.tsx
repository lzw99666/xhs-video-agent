import { LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "./Close.css";

export default function CloseChapter({ step }: ChapterStepProps) {
  void step;
  return (
    <div className="tk-close stage-3band">
      <div className="band-top">
        <div className="kicker">回收</div>
        <h2 className="tk-ch">温度不是聪明度旋钮</h2>
      </div>
      <div className="band-main viz-fill">
        <div className="tk-loop">
          <span className="tk-pole tk-pole--l">收敛</span>
          <LoopArrow label="温度" sublabel="同一个字，抽稳，还是抽散" />
          <span className="tk-pole tk-pole--r">发散</span>
        </div>
      </div>
      <div className="band-foot">
        <span className="label-mono">同一句话三个答案，不是它坏了，是它抽了三次签</span>
      </div>
    </div>
  );
}
