import type { Narration } from "../../registry/types";

/** 口播 —— 单步一行，长度即本章步数（与 script.md 拍数、beats.json 严格一致）。 */
export const narrations: Narration[] = [
  "装完先别急着用，翻一眼仓库。一千多个文件，顶层十几个目录，真正要看的只有三个。",
  "最该看的是 archify，引擎本体在里面：渲染、数据格式、校验规则。",
  "另外两个：integrations 是给别的 AI 接的适配层，experiments 是作者自己在试的，别当文档看。",
];
