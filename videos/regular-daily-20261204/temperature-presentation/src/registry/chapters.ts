import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import MechanismChapter from "../chapters/02-mechanism/Mechanism";
import { narrations as mechanismNarrations } from "../chapters/02-mechanism/narrations";
import MythChapter from "../chapters/03-myth/Myth";
import { narrations as mythNarrations } from "../chapters/03-myth/narrations";
import ActionChapter from "../chapters/04-action/Action";
import { narrations as actionNarrations } from "../chapters/04-action/narrations";
import CloseChapter from "../chapters/05-close/Close";
import { narrations as closeNarrations } from "../chapters/05-close/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "三个答案", narrations: hookNarrations, Component: HookChapter },
  { id: "mechanism", title: "它在抽签", narrations: mechanismNarrations, Component: MechanismChapter },
  { id: "myth", title: "零也不稳", narrations: mythNarrations, Component: MythChapter },
  { id: "action", title: "怎么设", narrations: actionNarrations, Component: ActionChapter },
  { id: "close", title: "回收", narrations: closeNarrations, Component: CloseChapter },
];
