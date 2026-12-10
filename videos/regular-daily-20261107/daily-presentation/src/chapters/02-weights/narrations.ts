import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "第一个抽屉，是权重。模型有多少参数，就有多少个小数要存。7B，说的是七十亿个参数。一个也省不掉。",
  "十六位精度下，一个参数占两个字节。七十亿乘二，十四 G。你只有八 G，第一步就装不进去——不是跑得慢，是根本塞不下。报错写的是显存不足，不是性能不够。",
];
