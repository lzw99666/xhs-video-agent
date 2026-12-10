import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "为什么会漏？现在的大模型，底层都是 Transformer。它让每两个字互相比一遍。一万 token，一亿对；十万 token，一百亿对。",
  "比不过来，注意力就不够分。Anthropic，做 Claude 的那家，工程博客写得很直白：上下文越长，模型越难准确回忆起里面的信息。他们叫它 context rot。",
  "所以你觉得它读完了，其实它是跳着读的。像手电筒照一张长桌，两头亮，中间那截是暗的。",
];
