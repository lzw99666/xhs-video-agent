import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Count from "../chapters/02-count/Count";
import { narrations as countNarrations } from "../chapters/02-count/narrations";
import Cost from "../chapters/03-cost/Cost";
import { narrations as costNarrations } from "../chapters/03-cost/narrations";
import Shrink from "../chapters/04-shrink/Shrink";
import { narrations as shrinkNarrations } from "../chapters/04-shrink/narrations";
import Act from "../chapters/05-act/Act";
import { narrations as actNarrations } from "../chapters/05-act/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 4 + 2 + 2 + 2 = 12，与 script.md 拍数、beats.json 条目数严格相等。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "一张截图进来，先被切开", narrations: hookNarrations, Component: Hook },
  { id: "count", title: "一块一块数给你看", narrations: countNarrations, Component: Count },
  { id: "cost", title: "代价：越塞越少，还越贵", narrations: costNarrations, Component: Cost },
  { id: "shrink", title: "那缩小不就行了？", narrations: shrinkNarrations, Component: Shrink },
  { id: "act", title: "三条动作 + 回收钩子", narrations: actNarrations, Component: Act },
];
