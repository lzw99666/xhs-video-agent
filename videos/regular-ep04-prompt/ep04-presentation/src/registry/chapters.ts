import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookN } from "../chapters/01-hook/narrations";
import WhatChapter from "../chapters/02-what/What";
import { narrations as whatN } from "../chapters/02-what/narrations";
import CostChapter from "../chapters/03-cost/Cost";
import { narrations as costN } from "../chapters/03-cost/narrations";
import WindowChapter from "../chapters/04-window/Window";
import { narrations as windowN } from "../chapters/04-window/narrations";
import SaveChapter from "../chapters/05-save/Save";
import { narrations as saveN } from "../chapters/05-save/narrations";
import CountChapter from "../chapters/06-count/Count";
import { narrations as countN } from "../chapters/06-count/narrations";
import EndingChapter from "../chapters/07-ending/Ending";
import { narrations as endingN } from "../chapters/07-ending/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "hook",    title: "钩子与亮相",     narrations: hookN,    Component: HookChapter },
  { id: "what",    title: "好Prompt长啥样", narrations: whatN,    Component: WhatChapter },
  { id: "cost",    title: "坑一·当搜索引擎", narrations: costN,    Component: CostChapter },
  { id: "window",  title: "坑二·太贪心",   narrations: windowN,  Component: WindowChapter },
  { id: "save",    title: "坑三·不迭代",   narrations: saveN,    Component: SaveChapter },
  { id: "count",   title: "总结清单",       narrations: countN,   Component: CountChapter },
  { id: "ending",  title: "收尾落款",       narrations: endingN,  Component: EndingChapter },
];
