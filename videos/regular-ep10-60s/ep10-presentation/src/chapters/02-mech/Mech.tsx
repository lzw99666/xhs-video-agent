import { FolderTree, LoopArrow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/**
 * 02 · 它进屋干了两件事（2 步）
 * step 0 = 名单文件在哪、是干什么的（先解释 authorized_keys，再讲被加了一把）
 * step 1 = 开机自启 + 每 60 秒重连（把"一次"变成"一直"）
 */
export default function Mech({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x10-scene stage-3band">
        <div className="band-top">
          <div className="x10-kick">它动的是这个文件</div>
          <h1 className="x10-h1">
            名单，就是<em>谁可以进门</em>
          </h1>
        </div>

        <div className="band-main viz-fill">
          <FolderTree
            activeIndex={1}
            items={["~/.ssh/", "authorized_keys ← 它加的", "known_hosts", "config"]}
          />
        </div>

        <div className="band-foot">
          <span>名单里每一行 = 一个能免密进来的人</span>
          <span className="x10-src">S1 通告 · §SSH</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x10-scene stage-3band">
      <div className="band-top">
        <div className="x10-kick">第二件事</div>
        <h1 className="x10-h1">
          开机自启，
          <br />
          每 <em>60 秒</em>重连
        </h1>
      </div>

      <div className="band-main viz-fill">
        <LoopArrow label="60s" sublabel="重连一次，无限循环" />
      </div>

      <div className="band-foot">
        <span>macOS LaunchAgent · Windows 计划任务 · Linux crontab</span>
        <span className="x10-src">S1 / S4</span>
      </div>
    </div>
  );
}
