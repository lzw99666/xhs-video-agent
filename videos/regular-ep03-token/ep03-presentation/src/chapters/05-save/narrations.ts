import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0 — 第一招
  "讲完原理，上点真能用的。省 Token，第一招：把 system prompt 里的废话和重复指令删干净。模型不用读多余的话，自然就省。",
  // step 1 — 第二招
  "第二招：长文档别整篇丢进去，先摘要再喂。几千字的资料，先压成几百字重点，Token 直接砍一大半。这是我最常用的省法。",
  // step 2 — 第三招
  "第三招：同一个会话别无限累积历史，聊清楚一段就开新会话。别让旧废话一直占着窗口烧钱。三招加起来，账单能肉眼可见地降。",
];
