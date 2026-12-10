import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0 — 坑三登场
  "坑三最可惜：拿到不满意的结果，第一反应是换模型、骂它笨，从来不想着改 Prompt。",
  // step 1 — 为什么翻车
  "但你没给它示例啊。复杂任务不带 few-shot，同一类指令能反复翻车。模型背锅，其实是你没教它。",
  // step 2 — 破法
  "破法：给一两个示例，再一轮一轮改。Prompt 是调出来的，不是一次写对的。改 Prompt 比换模型管用得多。",
];
