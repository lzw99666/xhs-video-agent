import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "量化，就是把模型存的每个数字，从 16 位小数，砍成 4 位整数。同样叫 4bit，Q4_K_M 的分组更细，重要层还留 6 位。",
  "像尺子从毫米刻度换成厘米刻度：量得粗了，但省三倍空间。",
  "同一张文件列表，最大的 32G，Q4 只要 4.9G。8G 卡从装不下，变成装得下。",
];
