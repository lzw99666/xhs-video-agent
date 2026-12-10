import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0 — 方法一
  "想心里有数，就去看各家官方的 tokenizer 在线工具，粘一段文字就能看到切成了几个 Token。不用装软件，网页打开就能试。",
  // step 1 — 方法二
  "如果你在写代码调 API，返回结果里通常带一个 usage 字段，prompt_tokens 和 completion_tokens 写得清清楚楚。不同模型切法也不同，值得对比看看。",
];
