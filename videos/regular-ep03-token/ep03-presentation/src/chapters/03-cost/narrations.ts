import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0 — 计费单位
  "那它跟你有啥关系？最直接的就是：各家 API 都是按 Token 算钱的，不是按你敲的字数。你以为在聊天，其实在按量计费。",
  // step 1 — 报价 + 累计
  "你看到的报价大多是「每 1K Token 多少钱」。你每发一句、AI 每回一句，都在累计消耗。有的模型输入便宜、输出贵，所以让 AI 少说废话也能省。",
  // step 2 — 长对话越聊越贵
  "而且上下文越长越贵——你前面聊的所有历史，模型都得重新读一遍，全算 Token。所以长对话越聊越烧钱，是真的，不是错觉。",
];
