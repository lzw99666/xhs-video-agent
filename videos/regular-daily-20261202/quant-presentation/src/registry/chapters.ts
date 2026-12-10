import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import DefineChapter from "../chapters/02-define/Define";
import { narrations as defineNarrations } from "../chapters/02-define/narrations";
import QualityChapter from "../chapters/03-quality/Quality";
import { narrations as qualityNarrations } from "../chapters/03-quality/narrations";
import CliffChapter from "../chapters/04-cliff/Cliff";
import { narrations as cliffNarrations } from "../chapters/04-cliff/narrations";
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
    title: "省一半，丢多少",
    narrations: hookNarrations,
    Component: HookChapter,
  },
  {
    id: "define",
    title: "量化是什么",
    narrations: defineNarrations,
    Component: DefineChapter,
  },
  {
    id: "quality",
    title: "质量账",
    narrations: qualityNarrations,
    Component: QualityChapter,
  },
  {
    id: "cliff",
    title: "断崖与容量",
    narrations: cliffNarrations,
    Component: CliffChapter,
  },
  {
    id: "action",
    title: "8G 怎么下",
    narrations: actionNarrations,
    Component: ActionChapter,
  },
];
