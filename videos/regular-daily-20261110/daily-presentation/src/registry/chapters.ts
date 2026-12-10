import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Price from "../chapters/02-price/Price";
import { narrations as priceNarrations } from "../chapters/02-price/narrations";
import Resend from "../chapters/03-resend/Resend";
import { narrations as resendNarrations } from "../chapters/03-resend/narrations";
import Cache from "../chapters/04-cache/Cache";
import { narrations as cacheNarrations } from "../chapters/04-cache/narrations";
import Action from "../chapters/05-action/Action";
import { narrations as actionNarrations } from "../chapters/05-action/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 2 + 3 + 2 + 3 = 12，与 script.md 拍数、beats.json 条目数严格相等。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "第二十轮，贵了二十份", narrations: hookNarrations, Component: Hook },
  { id: "price", title: "两个价，不是一个价", narrations: priceNarrations, Component: Price },
  { id: "resend", title: "每轮重发整本账", narrations: resendNarrations, Component: Resend },
  { id: "cache", title: "一折，一改就作废", narrations: cacheNarrations, Component: Cache },
  { id: "action", title: "三件事，和那个第二十轮", narrations: actionNarrations, Component: Action },
];
