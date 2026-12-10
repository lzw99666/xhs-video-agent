import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Chain from "../chapters/02-chain/Chain";
import { narrations as chainNarrations } from "../chapters/02-chain/narrations";
import Noop from "../chapters/03-noop/Noop";
import { narrations as noopNarrations } from "../chapters/03-noop/narrations";
import Fix from "../chapters/04-fix/Fix";
import { narrations as fixNarrations } from "../chapters/04-fix/narrations";
import Close from "../chapters/05-close/Close";
import { narrations as closeNarrations } from "../chapters/05-close/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 3 + 2 + 4 + 1 = 12，与 script.md 拍数、beats.json 条目数严格相等。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "三张单子，三个数", narrations: hookNarrations, Component: Hook },
  { id: "chain", title: "它不是算，是接龙", narrations: chainNarrations, Component: Chain },
  { id: "noop", title: "加一句废话就崩", narrations: noopNarrations, Component: Noop },
  { id: "fix", title: "三个动作，把算拿出去", narrations: fixNarrations, Component: Fix },
  { id: "close", title: "回到那三张报价单", narrations: closeNarrations, Component: Close },
];
