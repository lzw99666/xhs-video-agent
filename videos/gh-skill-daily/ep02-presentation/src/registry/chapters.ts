import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookN } from "../chapters/01-hook/narrations";
import WhatChapter from "../chapters/02-what/What";
import { narrations as whatN } from "../chapters/02-what/narrations";
import InstallChapter from "../chapters/03-install/Install";
import { narrations as installN } from "../chapters/03-install/narrations";
import TreeChapter from "../chapters/04-tree/Tree";
import { narrations as treeN } from "../chapters/04-tree/narrations";
import TddChapter from "../chapters/05-tdd/Tdd";
import { narrations as tddN } from "../chapters/05-tdd/narrations";
import AlignChapter from "../chapters/06-align/Align";
import { narrations as alignN } from "../chapters/06-align/narrations";
import ForYouChapter from "../chapters/07-foryou/ForYou";
import { narrations as forYouN } from "../chapters/07-foryou/narrations";
import VerdictChapter from "../chapters/08-verdict/Verdict";
import { narrations as verdictN } from "../chapters/08-verdict/narrations";

export const CHAPTERS: ChapterDef[] = [
  { id: "hook",    title: "钩子与亮相",   narrations: hookN,    Component: HookChapter },
  { id: "what",    title: "它是什么",     narrations: whatN,    Component: WhatChapter },
  { id: "install", title: "怎么装",       narrations: installN, Component: InstallChapter },
  { id: "tree",    title: "项目结构树",   narrations: treeN,    Component: TreeChapter },
  { id: "tdd",     title: "重点技能·tdd", narrations: tddN,     Component: TddChapter },
  { id: "align",   title: "重点技能·对齐", narrations: alignN,  Component: AlignChapter },
  { id: "foryou",  title: "对你有什么用", narrations: forYouN,  Component: ForYouChapter },
  { id: "verdict", title: "值不值",       narrations: verdictN, Component: VerdictChapter },
];
