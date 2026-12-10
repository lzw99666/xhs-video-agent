import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
"另一个常用 AI，Claude，它的接口文档里，模型停下来的原因是个列表。正常说完标 end_turn，撞到上限单列一个 max_tokens。token 就是模型切字的最小单位。OpenAI 那边还有个同款参数，叫 max_completion_tokens，连推理用掉的 token 也算进去。",
"上限本身是个必填参数，官方解释就一句：生成到这个数，就必须停。它思考时用掉的部分，也一起算。文档还补一句：有时候它没到上限，也会自己停。所以它不是建议，是硬闸。",
];
