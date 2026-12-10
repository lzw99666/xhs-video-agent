import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Weights from "../chapters/02-weights/Weights";
import { narrations as weightsNarrations } from "../chapters/02-weights/narrations";
import Quant from "../chapters/03-quant/Quant";
import { narrations as quantNarrations } from "../chapters/03-quant/narrations";
import Kv from "../chapters/04-kv/Kv";
import { narrations as kvNarrations } from "../chapters/04-kv/narrations";
import Card from "../chapters/05-card/Card";
import { narrations as cardNarrations } from "../chapters/05-card/narrations";
import Close from "../chapters/06-close/Close";
import { narrations as closeNarrations } from "../chapters/06-close/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 2 + 3 + 4 + 1 + 1 = 13，与 script.md 拍数、beats.json 条目数严格相等。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "现象：同一张卡，两种结果", narrations: hookNarrations, Component: Hook },
  { id: "weights", title: "抽屉一：权重", narrations: weightsNarrations, Component: Weights },
  { id: "quant", title: "抽屉二：量化", narrations: quantNarrations, Component: Quant },
  { id: "kv", title: "抽屉三：KV 缓存", narrations: kvNarrations, Component: Kv },
  { id: "card", title: "你的卡能装多少", narrations: cardNarrations, Component: Card },
  { id: "close", title: "顺序反过来", narrations: closeNarrations, Component: Close },
];
