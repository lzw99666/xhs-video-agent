import type { Narration } from "../../registry/types";

/** 口播 —— 单步一行，长度即本章步数（与 script.md 拍数、beats.json 严格一致）。 */
export const narrations: Narration[] = [
  "架构图只是其中一种。时序、数据流、状态机、表关系、类图、目录树、时间线，各有各的场合。",
  "有些问题一张图不够——它给一整页，叫\"一问一页\"：问它最慢那百分之一的请求为什么从八十毫秒涨到六百，结论在前，每格一个问题，带出处。",
];
