import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Zero from "../chapters/02-zero/Zero";
import { narrations as zeroNarrations } from "../chapters/02-zero/narrations";
import Load from "../chapters/03-load/Load";
import { narrations as loadNarrations } from "../chapters/03-load/narrations";
import Cost from "../chapters/04-cost/Cost";
import { narrations as costNarrations } from "../chapters/04-cost/narrations";
import Write from "../chapters/05-write/Write";
import { narrations as writeNarrations } from "../chapters/05-write/narrations";
import Fix from "../chapters/06-fix/Fix";
import { narrations as fixNarrations } from "../chapters/06-fix/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 1 + 2 + 3 + 2 + 2 = 12，与 script.md 拍数、beats.json 条目数严格相等
 * （check.ps1 C2 / C3 / C4）。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "换个仓库就变傻", narrations: hookNarrations, Component: Hook },
  { id: "zero", title: "它没记住你的项目", narrations: zeroNarrations, Component: Zero },
  { id: "load", title: "开工先读说明书", narrations: loadNarrations, Component: Load },
  { id: "cost", title: "代价：占预算", narrations: costNarrations, Component: Cost },
  { id: "write", title: "三样就够", narrations: writeNarrations, Component: Write },
  { id: "fix", title: "今天就能做", narrations: fixNarrations, Component: Fix },
];
