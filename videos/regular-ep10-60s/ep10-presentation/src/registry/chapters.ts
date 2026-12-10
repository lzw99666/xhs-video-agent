import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Mech from "../chapters/02-mech/Mech";
import { narrations as mechNarrations } from "../chapters/02-mech/narrations";
import Risk from "../chapters/03-risk/Risk";
import { narrations as riskNarrations } from "../chapters/03-risk/narrations";
import Fix from "../chapters/04-fix/Fix";
import { narrations as fixNarrations } from "../chapters/04-fix/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 2 + 2 + 2 = 8，与 script.md 拍数、beats.json 条目数严格相等
 * （check.ps1 C2 / C3 / C4）。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "五千台机器多了一把钥匙", narrations: hookNarrations, Component: Hook },
  { id: "mech", title: "名单，和每 60 秒的自启", narrations: mechNarrations, Component: Mech },
  { id: "risk", title: "失败不等于干净", narrations: riskNarrations, Component: Risk },
  { id: "fix", title: "十秒自查，然后升级", narrations: fixNarrations, Component: Fix },
];
