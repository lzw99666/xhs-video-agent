import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import ExperimentChapter from "../chapters/02-experiment/Experiment";
import { narrations as experimentNarrations } from "../chapters/02-experiment/narrations";
import MechanismChapter from "../chapters/03-mechanism/Mechanism";
import { narrations as mechanismNarrations } from "../chapters/03-mechanism/narrations";
import CapacityChapter from "../chapters/04-capacity/Capacity";
import { narrations as capacityNarrations } from "../chapters/04-capacity/narrations";
import ActionChapter from "../chapters/05-action/Action";
import { narrations as actionNarrations } from "../chapters/05-action/narrations";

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
  {
    id: "hook",
    title: "只看两头",
    narrations: hookNarrations,
    Component: HookChapter,
  },
  {
    id: "experiment",
    title: "才三千 token",
    narrations: experimentNarrations,
    Component: ExperimentChapter,
  },
  {
    id: "mechanism",
    title: "为什么漏",
    narrations: mechanismNarrations,
    Component: MechanismChapter,
  },
  {
    id: "capacity",
    title: "换更大的桌子",
    narrations: capacityNarrations,
    Component: CapacityChapter,
  },
  {
    id: "action",
    title: "三条动作",
    narrations: actionNarrations,
    Component: ActionChapter,
  },
];
