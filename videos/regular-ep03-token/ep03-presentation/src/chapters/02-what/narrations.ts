import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0 — 结论
  "先说结论：Token 不是字母，也不是单词，它是模型「切文本」的最小单位——模型眼里的「字数」。你发出的每个字，模型都得先切成 Token 才读得懂。",
  // step 1 — 中英文切法对比
  "而且不同语言切法不一样。英文常按词片切，像 Unbelievable 可能被劈成 Un + believable 两三块；中文基本按字或词，一个汉字往往就占一个 Token。所以同样一句中文，切出来的块常常比英文多。",
  // step 2 — 结论点
  "所以同一个意思，中文的 Token 数常常比英文多。这也就是为什么同样一段话，你用中文问，账单会比用英文贵一点。别小看这点差价，长文本会把它放大。",
];
