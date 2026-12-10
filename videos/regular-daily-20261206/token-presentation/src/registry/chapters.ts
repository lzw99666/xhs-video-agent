import type { ChapterDef } from "./types";
import HookChapter from "../chapters/02-hook/Hook";
import { narrations as hookNarrations } from "../chapters/02-hook/narrations";
import EvidenceChapter from "../chapters/03-evidence/Evidence";
import { narrations as evidenceNarrations } from "../chapters/03-evidence/narrations";
import MechanismChapter from "../chapters/04-mechanism/Mechanism";
import { narrations as mechanismNarrations } from "../chapters/04-mechanism/narrations";
import ActionChapter from "../chapters/05-action/Action";
import { narrations as actionNarrations } from "../chapters/05-action/narrations";
import CloseChapter from "../chapters/06-close/Close";
import { narrations as closeNarrations } from "../chapters/06-close/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter provides a `narrations: Narration[]` array whose length is the
 * chapter's step count — audio synthesis, the runtime stepper and the chapter
 * `step` switch all read this same array.
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "数不对", narrations: hookNarrations, Component: HookChapter },
  { id: "evidence", title: "论文怎么说", narrations: evidenceNarrations, Component: EvidenceChapter },
  { id: "mechanism", title: "它拿到什么", narrations: mechanismNarrations, Component: MechanismChapter },
  { id: "action", title: "什么时候翻车 · 怎么修", narrations: actionNarrations, Component: ActionChapter },
  { id: "close", title: "回收", narrations: closeNarrations, Component: CloseChapter },
];
