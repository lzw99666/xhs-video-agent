import type { ChapterDef } from "./types";
import Hook from "../chapters/01-hook/Hook";
import { narrations as hookNarrations } from "../chapters/01-hook/narrations";
import What from "../chapters/02-what/What";
import { narrations as whatNarrations } from "../chapters/02-what/narrations";
import Install from "../chapters/03-install/Install";
import { narrations as installNarrations } from "../chapters/03-install/narrations";
import Tree from "../chapters/04-tree/Tree";
import { narrations as treeNarrations } from "../chapters/04-tree/narrations";
import Skill1 from "../chapters/05-skill1/Skill1";
import { narrations as skill1Narrations } from "../chapters/05-skill1/narrations";
import Skill23 from "../chapters/06-skill23/Skill23";
import { narrations as skill23Narrations } from "../chapters/06-skill23/narrations";
import ForYou from "../chapters/07-foryou/ForYou";
import { narrations as foryouNarrations } from "../chapters/07-foryou/narrations";
import Verdict from "../chapters/08-verdict/Verdict";
import { narrations as verdictNarrations } from "../chapters/08-verdict/narrations";

/**
 * 顺序 = 播放顺序。`id` 必须与 beats.json 的 chapter、以及
 * public/audio/<id>/ 目录名一致。
 *
 * 总步数 = 2 + 2 + 1 + 3 + 2 + 2 + 1 + 1 = 14，与 script.md 拍数、
 * beats.json 条目数严格相等。
 */
export const CHAPTERS: ChapterDef[] = [
  { id: "hook", title: "痛点：画图是最费劲那步", narrations: hookNarrations, Component: Hook },
  { id: "what", title: "它是什么", narrations: whatNarrations, Component: What },
  { id: "install", title: "怎么装", narrations: installNarrations, Component: Install },
  { id: "tree", title: "项目结构树", narrations: treeNarrations, Component: Tree },
  { id: "skill1", title: "技能①：读仓库带出处", narrations: skill1Narrations, Component: Skill1 },
  { id: "skill23", title: "技能②③：图型与一问一页", narrations: skill23Narrations, Component: Skill23 },
  { id: "foryou", title: "谁该装", narrations: foryouNarrations, Component: ForYou },
  { id: "verdict", title: "数据与动作", narrations: verdictNarrations, Component: Verdict },
];
