import type { Narration } from "../../registry/types";

/** load · 2 步 —— 与 beats.json 的 load:1..2 逐字一致 */
export const narrations: Narration[] = [
  "所以开工第一步，它去翻目录。当前文件夹、往上每一层，说明书全找出来，拼成一段话，贴在最前面。越靠近你正在改的文件，越算数。",
  "子目录的说明更晚加载。它读到那个目录的文件，才去取那一份。所以大仓库可以每个包一份规矩。OpenAI 的主仓，放了 88 个。",
];
