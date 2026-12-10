import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Words from "../chapters/02-words/Words";
import { narrations as wordsNarrations } from "../chapters/02-words/narrations";
import Sentences from "../chapters/03-sentences/Sentences";
import { narrations as sentencesNarrations } from "../chapters/03-sentences/narrations";
import Facts from "../chapters/04-facts/Facts";
import { narrations as factsNarrations } from "../chapters/04-facts/narrations";
import Mean from "../chapters/05-mean/Mean";
import { narrations as meanNarrations } from "../chapters/05-mean/narrations";
import Fix from "../chapters/06-fix/Fix";
import { narrations as fixNarrations } from "../chapters/06-fix/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 6 + 5 + 2 + 3 + 2 = 20，与 script.md 拍数、beats.json 条目数严格相等
 * （check.ps1 C2 / C3 / C4）。
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "hook",
    title: "现象：一眼被认出来",
    narrations: hookNarrations,
    Component: Hook,
  },
  {
    id: "words",
    title: "第一层：词",
    narrations: wordsNarrations,
    Component: Words,
  },
  {
    id: "sentences",
    title: "第二层：句子",
    narrations: sentencesNarrations,
    Component: Sentences,
  },
  {
    id: "facts",
    title: "第三层：事",
    narrations: factsNarrations,
    Component: Facts,
  },
  {
    id: "mean",
    title: "机制：它在求平均",
    narrations: meanNarrations,
    Component: Mean,
  },
  {
    id: "fix",
    title: "药方：加具体",
    narrations: fixNarrations,
    Component: Fix,
  },
];
