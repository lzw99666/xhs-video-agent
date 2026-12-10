import type { ChapterDef } from "./types";
import HookChapter from "../chapters/hook/Hook";
import { narrations as hookNarrations } from "../chapters/hook/narrations";
import EvidenceChapter from "../chapters/evidence/Evidence";
import { narrations as evidenceNarrations } from "../chapters/evidence/narrations";
import WhyChapter from "../chapters/why/Why";
import { narrations as whyNarrations } from "../chapters/why/narrations";
import ActionChapter from "../chapters/action/Action";
import { narrations as actionNarrations } from "../chapters/action/narrations";
import CloseChapter from "../chapters/close/Close";
import { narrations as closeNarrations } from "../chapters/close/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "hook",
    title: "一质疑就改口",
    narrations: hookNarrations,
    Component: HookChapter,
  },
  {
    id: "evidence",
    title: "五个全中招",
    narrations: evidenceNarrations,
    Component: EvidenceChapter,
  },
  {
    id: "why",
    title: "谁教会它讨好",
    narrations: whyNarrations,
    Component: WhyChapter,
  },
  {
    id: "action",
    title: "三个动作",
    narrations: actionNarrations,
    Component: ActionChapter,
  },
  {
    id: "close",
    title: "回收",
    narrations: closeNarrations,
    Component: CloseChapter,
  },
];
