import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import Numbers from "../chapters/02-numbers/Numbers";
import Cause from "../chapters/03-cause/Cause";
import Size from "../chapters/04-size/Size";
import Fix from "../chapters/05-fix/Fix";
import Close from "../chapters/06-close/Close";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import { narrations as numbersNarrations } from "../chapters/02-numbers/narrations";
import { narrations as causeNarrations } from "../chapters/03-cause/narrations";
import { narrations as sizeNarrations } from "../chapters/04-size/narrations";
import { narrations as fixNarrations } from "../chapters/05-fix/narrations";
import { narrations as closeNarrations } from "../chapters/06-close/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "四百字一块", narrations: hookNarrations, Component: Hook },
  { id: "numbers", title: "两组数", narrations: numbersNarrations, Component: Numbers },
  { id: "cause", title: "块里少了归属", narrations: causeNarrations, Component: Cause },
  { id: "size", title: "切多大", narrations: sizeNarrations, Component: Size },
  { id: "fix", title: "怎么改", narrations: fixNarrations, Component: Fix },
  { id: "close", title: "边界与回收", narrations: closeNarrations, Component: Close },
];
