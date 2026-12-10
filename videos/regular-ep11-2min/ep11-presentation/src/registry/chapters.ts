import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Mech from "../chapters/02-mech/Mech";
import { narrations as mechNarrations } from "../chapters/02-mech/narrations";
import Knob from "../chapters/03-knob/Knob";
import { narrations as knobNarrations } from "../chapters/03-knob/narrations";
import Turn from "../chapters/04-turn/Turn";
import { narrations as turnNarrations } from "../chapters/04-turn/narrations";
import Fix from "../chapters/05-fix/Fix";
import { narrations as fixNarrations } from "../chapters/05-fix/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 2 + 3 + 4 + 2 = 13，与 script.md 拍数、beats.json 条目数严格相等
 * （check.ps1 C2 / C3 / C4）。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "三份答案", narrations: hookNarrations, Component: Hook },
  { id: "mech", title: "一次只算一个词", narrations: mechNarrations, Component: Mech },
  { id: "knob", title: "两个旋钮", narrations: knobNarrations, Component: Knob },
  { id: "turn", title: "拧到零也不稳", narrations: turnNarrations, Component: Turn },
  { id: "fix", title: "两档，一条纪律", narrations: fixNarrations, Component: Fix },
];
