import type { ChapterDef } from "./types";
import HookChapter from "../chapters/02-hook/Hook";
import { narrations as hookNarrations } from "../chapters/02-hook/narrations";
import SignalChapter from "../chapters/03-signal/Signal";
import { narrations as signalNarrations } from "../chapters/03-signal/narrations";
import MechanismChapter from "../chapters/04-mechanism/Mechanism";
import { narrations as mechanismNarrations } from "../chapters/04-mechanism/narrations";
import ActionChapter from "../chapters/05-action/Action";
import { narrations as actionNarrations } from "../chapters/05-action/narrations";
import CloseChapter from "../chapters/06-close/Close";
import { narrations as closeNarrations } from "../chapters/06-close/narrations";

/**
 * Order = order of presentation.
 * narrations.length === chapter step count (audio + stepper both read it).
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "hook",
    title: "断在「因此，」",
    narrations: hookNarrations,
    Component: HookChapter,
  },
  {
    id: "signal",
    title: "文档里的两个原因",
    narrations: signalNarrations,
    Component: SignalChapter,
  },
  {
    id: "mechanism",
    title: "配额按 token 算",
    narrations: mechanismNarrations,
    Component: MechanismChapter,
  },
  {
    id: "action",
    title: "三个信号，三招",
    narrations: actionNarrations,
    Component: ActionChapter,
  },
  {
    id: "close",
    title: "那一格用完了",
    narrations: closeNarrations,
    Component: CloseChapter,
  },
];
