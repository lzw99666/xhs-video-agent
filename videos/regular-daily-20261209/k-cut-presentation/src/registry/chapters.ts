import type { ChapterDef } from "./types";
import HookChapter from "../chapters/02-hook/Hook";
import { narrations as hookNarrations } from "../chapters/02-hook/narrations";
import WhyChapter from "../chapters/03-why/Why";
import { narrations as whyNarrations } from "../chapters/03-why/narrations";
import ProofChapter from "../chapters/04-proof/Proof";
import { narrations as proofNarrations } from "../chapters/04-proof/narrations";
import ToolChapter from "../chapters/05-tool/Tool";
import { narrations as toolNarrations } from "../chapters/05-tool/narrations";
import ActChapter from "../chapters/06-act/Act";
import { narrations as actNarrations } from "../chapters/06-act/narrations";
import CloseChapter from "../chapters/07-close/Close";
import { narrations as closeNarrations } from "../chapters/07-close/narrations";

/**
 * Order = order of presentation.
 * narrations.length === chapter step count (audio + stepper both read it).
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "它报的是五月的", narrations: hookNarrations, Component: HookChapter },
  { id: "why", title: "训练结束那天就停住", narrations: whyNarrations, Component: WhyChapter },
  { id: "proof", title: "文档里标着日期", narrations: proofNarrations, Component: ProofChapter },
  { id: "tool", title: "它不是查，是背", narrations: toolNarrations, Component: ToolChapter },
  { id: "act", title: "两个动作", narrations: actNarrations, Component: ActChapter },
  { id: "close", title: "日历停在六月", narrations: closeNarrations, Component: CloseChapter },
];
