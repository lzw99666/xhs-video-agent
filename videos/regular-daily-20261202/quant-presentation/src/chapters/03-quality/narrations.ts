import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "质量呢？llama.cpp 作者 2023 年合并前拿 7B 测过，7B 就是七十亿参数。原版困惑度 5.91，Q4 是 5.96。",
  "差 0.9%，日常听不出来；同一模型内能比，跨模型不能比。不同模型耐压程度不一样，Q4 不是对谁都只掉 0.9%。",
  "同样显存，4 位的大模型，常常赢过 8 位的小模型。60B 的 4bit，30B 的 8bit，占一样多。显存不够时，先换大模型，别先降精度。",
];
