import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "所以下载认准 Q4_K_M。K 是分组压缩，M 是中等档。Ollama 默认就是它，ollama show，能看到量化等级。",
  "数字、日期、代码这类活，用 Q6 或 Q8 再核一遍。同一组测试里，Q6 只涨 0.07%，几乎无损。",
  "8G 卡跑 4bit，丢的是百分之一，不是一半。认准 Q4_K_M；真正变傻的，是为省 2G 点 Q2。省下的显存，够你把上下文开长一点。",
];
