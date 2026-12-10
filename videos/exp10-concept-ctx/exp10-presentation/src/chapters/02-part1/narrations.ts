import type { Narration } from "../../registry/types";

/** part1 · 5 步 —— 与 beats.json 的 part1:1..5 逐字一致 */
export const narrations: Narration[] = [
  "这个上限叫上下文窗口，就是模型一次请求能塞进去的字数。",
  "这里的单位叫 token，就是它切字的最小单位，一个词、一个标点都算一个。",
  "窗口算的不只是你输入的字，还有它写出的回答和思考的步骤。",
  "官方文档写得很直白：那个数，是输入、输出、推理加起来。",
  "装不下怎么办？超出的部分直接截掉，你还没看见，它就已经没了。",
];
