import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import Part1 from "../chapters/02-part1/Part1";
import { narrations as part1Narrations } from "../chapters/02-part1/narrations";
import Part2 from "../chapters/03-part2/Part2";
import { narrations as part2Narrations } from "../chapters/03-part2/narrations";
import Part3 from "../chapters/04-part3/Part3";
import { narrations as part3Narrations } from "../chapters/04-part3/narrations";
import Ending from "../chapters/05-ending/Ending";
import { narrations as endingNarrations } from "../chapters/05-ending/narrations";

/**
 * Order = order of presentation. `id` must equal the chapter id used in
 * `beats.json` and the audio folder `public/audio/<id>/`.
 *
 * Total steps = 3 + 5 + 5 + 4 + 4 = 21，与 script.md 拍数、beats.json
 * 条目数严格相等（check.ps1 C2 / C3 / C4）。
 * 结构骨架与 exp10 完全同形（钩子 3 / 主体 5-5-4 / 结尾 4），供形态对照实验。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "复制进对话框，全散了", narrations: hookNarrations, Component: Hook },
  { id: "part1", title: "文档交给 markitdown", narrations: part1Narrations, Component: Part1 },
  { id: "part2", title: "网页交给 trafilatura", narrations: part2Narrations, Component: Part2 },
  { id: "part3", title: "视频交给 yt-dlp", narrations: part3Narrations, Component: Part3 },
  { id: "ending", title: "按类型选，转完挑着喂", narrations: endingNarrations, Component: Ending },
];
