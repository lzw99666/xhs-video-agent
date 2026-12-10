import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Exam from "../chapters/02-exam/Exam";
import { narrations as examNarrations } from "../chapters/02-exam/narrations";
import How from "../chapters/03-how/How";
import { narrations as howNarrations } from "../chapters/03-how/narrations";
import Numbers from "../chapters/04-numbers/Numbers";
import { narrations as numbersNarrations } from "../chapters/04-numbers/narrations";
import Gap from "../chapters/05-gap/Gap";
import { narrations as gapNarrations } from "../chapters/05-gap/narrations";
import Cause from "../chapters/06-cause/Cause";
import { narrations as causeNarrations } from "../chapters/06-cause/narrations";
import Act from "../chapters/07-actions/Act";
import { narrations as actNarrations } from "../chapters/07-actions/narrations";
import Ending from "../chapters/08-ending/Ending";
import { narrations as endingNarrations } from "../chapters/08-ending/narrations";

/**
 * Order = order of presentation. `id` must equal the chapter id used in
 * `beats.json` and the audio folder `public/audio/<id>/`.
 *
 * Total steps = 2 + 3 + 4 + 3 + 3 + 3 + 4 + 2 = 24，与 script.md 拍数、
 * beats.json 条目数严格相等（check.ps1 C2 / C3 / C4）。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "执照考满分，真活只成一半", narrations: hookNarrations, Component: Hook },
  { id: "exam", title: "考试和干活，考的不是一回事", narrations: examNarrations, Component: Exam },
  { id: "how", title: "他们把「流程」变成了考题", narrations: howNarrations, Component: How },
  { id: "numbers", title: "一半都不到", narrations: numbersNarrations, Component: Numbers },
  { id: "gap", title: "低在哪一步", narrations: gapNarrations, Component: Gap },
  { id: "cause", title: "问题不在脑子，在交接", narrations: causeNarrations, Component: Cause },
  { id: "actions", title: "三个动作", narrations: actNarrations, Component: Act },
  { id: "ending", title: "执照满分，不等于能上班", narrations: endingNarrations, Component: Ending },
];
