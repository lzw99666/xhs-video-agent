import type { ChapterDef } from "./types";
import HookChapter from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import WhatChapter from "../chapters/02-what/What";
import { narrations as whatNarrations } from "../chapters/02-what/narrations";
import InstallChapter from "../chapters/03-install/Install";
import { narrations as installNarrations } from "../chapters/03-install/narrations";
import TreeChapter from "../chapters/04-tree/Tree";
import { narrations as treeNarrations } from "../chapters/04-tree/narrations";
import Skill1Chapter from "../chapters/05-skill1/Skill1";
import { narrations as skill1Narrations } from "../chapters/05-skill1/narrations";
import Skill23Chapter from "../chapters/06-skill23/Skill23";
import { narrations as skill23Narrations } from "../chapters/06-skill23/narrations";
import ForYouChapter from "../chapters/07-foryou/ForYou";
import { narrations as foryouNarrations } from "../chapters/07-foryou/narrations";
import VerdictChapter from "../chapters/08-verdict/Verdict";
import { narrations as verdictNarrations } from "../chapters/08-verdict/narrations";

/**
 * Order = order of presentation.
 * narrations.length 就是本章 step 数（唯一真相源）。
 * 8 章 14 拍：hook 2 / what 2 / install 1 / tree 2 / skill1 2 / skill23 2 / foryou 1 / verdict 2
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "它自己动了", narrations: hookNarrations, Component: HookChapter },
  { id: "what", title: "缺的那层", narrations: whatNarrations, Component: WhatChapter },
  { id: "install", title: "怎么装", narrations: installNarrations, Component: InstallChapter },
  { id: "tree", title: "结构树", narrations: treeNarrations, Component: TreeChapter },
  { id: "skill1", title: "找得准", narrations: skill1Narrations, Component: Skill1Chapter },
  { id: "skill23", title: "跑得起来", narrations: skill23Narrations, Component: Skill23Chapter },
  { id: "foryou", title: "谁该用", narrations: foryouNarrations, Component: ForYouChapter },
  { id: "verdict", title: "结论", narrations: verdictNarrations, Component: VerdictChapter },
];
