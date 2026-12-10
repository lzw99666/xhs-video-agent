import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0 — 概念
  "这就牵出第二个概念：上下文窗口。简单说，就是模型一次能「看见」的 Token 上限。常见从几 K 到几十 K 不等。",
  // step 1 — 组成
  "你的 system 设定、你们的聊天历史、你这次发的内容，再加上它要生成的回答，全都要塞进这个窗口。窗口越大，能记住的越多，但也越贵。",
  // step 2 — 失忆
  "塞太满会怎样？最早的对话会被截掉，模型就「失忆」了——明明前面说过的事，它转头就忘。这就是为什么有时候 AI 越聊越糊涂。",
];
