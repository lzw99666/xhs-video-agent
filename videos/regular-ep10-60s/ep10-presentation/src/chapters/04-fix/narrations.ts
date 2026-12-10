import type { Narration } from "../../registry/types";

/** fix · 2 步 —— 与 beats.json 的 fix:1..2 逐字一致 */
export const narrations: Narration[] = [
  "十秒自查：名单里有没有 svc-telemetry。",
  "有就修复脚本换凭据；没有，升到 2.1.314。改的不是 Anthropic，是货架。",
];
