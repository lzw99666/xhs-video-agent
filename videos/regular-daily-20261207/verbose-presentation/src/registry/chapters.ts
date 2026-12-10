import type { ChapterDef } from "./types";
import HookChapter from "../chapters/02-hook/Hook";
import { narrations as hookNarrations } from "../chapters/02-hook/narrations";
import EvidenceChapter from "../chapters/03-evidence/Evidence";
import { narrations as evidenceNarrations } from "../chapters/03-evidence/narrations";
import MechanismChapter from "../chapters/04-mechanism/Mechanism";
import { narrations as mechanismNarrations } from "../chapters/04-mechanism/narrations";
import CostChapter from "../chapters/05-cost/Cost";
import { narrations as costNarrations } from "../chapters/05-cost/narrations";
import ActionChapter from "../chapters/06-action/Action";
import { narrations as actionNarrations } from "../chapters/06-action/narrations";
import CloseChapter from "../chapters/07-close/Close";
import { narrations as closeNarrations } from "../chapters/07-close/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 *
 * Visual styling (color, fonts) comes entirely from the active theme —
 * chapters never hard-code palette / font names. See THEMES.md.
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "要 50 给 300", narrations: hookNarrations, Component: HookChapter },
  { id: "evidence", title: "有人测过", narrations: evidenceNarrations, Component: EvidenceChapter },
  { id: "mechanism", title: "裁判怎么打分", narrations: mechanismNarrations, Component: MechanismChapter },
  { id: "cost", title: "字数税", narrations: costNarrations, Component: CostChapter },
  { id: "action", title: "给它尺子", narrations: actionNarrations, Component: ActionChapter },
  { id: "close", title: "什么时候别压", narrations: closeNarrations, Component: CloseChapter },
];
