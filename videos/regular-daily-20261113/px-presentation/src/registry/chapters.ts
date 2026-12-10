import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Cut from "../chapters/02-cut/Cut";
import { narrations as cutNarrations } from "../chapters/02-cut/narrations";
import Grid from "../chapters/03-grid/Grid";
import { narrations as gridNarrations } from "../chapters/03-grid/narrations";
import Burn from "../chapters/04-burn/Burn";
import { narrations as burnNarrations } from "../chapters/04-burn/narrations";
import Action from "../chapters/05-action/Action";
import { narrations as actionNarrations } from "../chapters/05-action/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — this is the single source of truth for the
 * audio pipeline, the runtime stepper, and the `.tsx` step switch.
 *
 * 13 steps total: hook 2 / cut 3 / grid 2 / burn 3 / action 3.
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "三个价", narrations: hookNarrations, Component: Hook },
  { id: "cut", title: "三种切法", narrations: cutNarrations, Component: Cut },
  { id: "grid", title: "一格多大", narrations: gridNarrations, Component: Grid },
  { id: "burn", title: "两处翻车", narrations: burnNarrations, Component: Burn },
  { id: "action", title: "三步 + 回收", narrations: actionNarrations, Component: Action },
];
