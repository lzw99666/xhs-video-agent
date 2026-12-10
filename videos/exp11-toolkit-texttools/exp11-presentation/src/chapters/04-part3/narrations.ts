import type { Narration } from "../../registry/types";

/** part3 · 4 步 —— 与 beats.json 的 part3:1..4 逐字一致 */
export const narrations: Narration[] = [
  "第三个工具是视频。读讲座，最省事的是拿字幕。",
  "yt-dlp 本来是下载器，但它可以只拿字幕、不下视频。",
  "加两个参数，指定语言，字幕就安安静静落在本地。",
  "字幕是纯文本，一行一句话带时间码，丢给模型就能总结。",
];
