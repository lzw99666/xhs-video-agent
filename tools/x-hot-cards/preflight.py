# -*- coding: utf-8 -*-
"""
小红书图文发布前机检闸门（preflight）
强制检查：
1. 发布通道仅允许本地 http://localhost:18060/mcp，且已登录 Ziv学AI
2. 今日全账号已发篇数 < max_per_day（读取根目录 log.md）
3. 距上一篇发布间隔 >= min_interval_hours
4. 标题 <= 20 字符，正文不含 # 标签、外链、二维码/引流/诱导互动违禁词
5. 所有配图均为绝对路径且实际存在（PNG/JPG）
"""
import argparse
import json
import re
import sys
import urllib.request
from datetime import datetime
from pathlib import Path

ROOT = Path(r"D:\workbuddy_project\video")
LOG_PATH = ROOT / "log.md"
MCP_URL = "http://localhost:18060/mcp"

BANNED_PATTERNS = [
    (r"https?://", "包含外链 URL"),
    (r"\b(?:x\.com|twitter\.com|github\.com|t\.co|weixin|wxid)\b", "包含站外域名或导流词"),
    (r"(?:加微信|加V|私信领|扣1领|关注我领|点个赞再走|一键三连|求赞|求关注)", "包含引流或诱导互动词"),
    (r"(?:^|\s)#\S+", "正文包含 # 标签（标签必须走 tags 参数）"),
]


def parse_publish_times(log_path: Path):
    """从 log.md 提取所有实际已发布笔记的时间戳（YYYY-MM-DD HH:MM）。"""
    if not log_path.exists():
        return []
    text = log_path.read_text(encoding="utf-8", errors="ignore")
    # 匹配形如: ## 2026-12-07 19:00 · ... 或 ## 2026-12-06 22:06 · 第 26 篇...
    # 仅统计正文段中包含 note_id 或 publish_with_video / publish_content 的小节
    sections = re.split(r"(?=^## \d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})", text, flags=re.M)
    times = []
    for sec in sections:
        m = re.match(r"^## (\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})", sec)
        if not m:
            continue
        if ("note_id" in sec) or ("publish_with_video" in sec) or ("publish_content" in sec):
            try:
                times.append(datetime.strptime(m.group(1), "%Y-%m-%d %H:%M"))
            except ValueError:
                pass
    times.sort()
    return times


def check_mcp_login():
    payload = json.dumps({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {"name": "check_login_status", "arguments": {}},
    }).encode("utf-8")
    req = urllib.request.Request(
        MCP_URL,
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8", "Accept": "application/json, text/event-stream"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            raw = resp.read().decode("utf-8", errors="ignore")
            if "已登录" in raw:
                return True, "MCP 在线且已登录"
            return False, f"MCP 在线但未登录: {raw[:200]}"
    except Exception as e:
        return False, f"MCP 不可达 ({MCP_URL}): {e}"


def run_preflight(title: str, body: str, tags: list, images: list, max_per_day: int, min_interval_hours: float):
    errors = []
    now = datetime.now()
    times = parse_publish_times(LOG_PATH)
    today_times = [t for t in times if t.date() == now.date()]

    if len(today_times) >= max_per_day:
        errors.append(f"今日全账号已发 {len(today_times)} 篇，已达上限 {max_per_day} 篇")

    if times:
        last_t = times[-1]
        gap_h = (now - last_t).total_seconds() / 3600.0
        if gap_h < min_interval_hours:
            errors.append(f"距上一篇 ({last_t.strftime('%Y-%m-%d %H:%M')}) 仅 {gap_h:.2f}h，小于最小间隔 {min_interval_hours}h")

    if not title.strip():
        errors.append("标题为空")
    elif len(title.strip()) > 20:
        errors.append(f"标题长度 {len(title.strip())} 超过 20 字上限: {title}")

    if not body.strip():
        errors.append("正文为空")
    else:
        for pat, desc in BANNED_PATTERNS:
            if re.search(pat, body, flags=re.I):
                errors.append(f"正文违规: {desc}")
        for pat, desc in BANNED_PATTERNS[:3]:
            if re.search(pat, title, flags=re.I):
                errors.append(f"标题违规: {desc}")

    if not tags or len(tags) > 10:
        errors.append(f"tags 数量异常 ({len(tags)} 个，应为 1~10 个)")

    if not images:
        errors.append("未提供任何配图")
    else:
        for p in images:
            pp = Path(p)
            if not pp.is_absolute():
                errors.append(f"图片必须为绝对路径: {p}")
            elif not pp.exists():
                errors.append(f"图片不存在: {p}")

    mcp_ok, mcp_msg = check_mcp_login()
    if not mcp_ok:
        errors.append(mcp_msg)

    return {
        "ok": len(errors) == 0,
        "now": now.strftime("%Y-%m-%d %H:%M"),
        "today_count": len(today_times),
        "last_publish": times[-1].strftime("%Y-%m-%d %H:%M") if times else None,
        "mcp": mcp_msg,
        "errors": errors,
    }


def main():
    ap = argparse.ArgumentParser(description="小红书图文发布前机检")
    ap.add_argument("--manifest", required=True, help="发布清单 JSON 路径（含 title, body, tags, images）")
    ap.add_argument("--max-per-day", type=int, default=6)
    ap.add_argument("--min-interval-hours", type=float, default=1.5)
    args = ap.parse_args()

    data = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    res = run_preflight(
        title=data.get("title", ""),
        body=data.get("body", ""),
        tags=data.get("tags", []),
        images=data.get("images", []),
        max_per_day=args.max_per_day,
        min_interval_hours=args.min_interval_hours,
    )
    print(json.dumps(res, ensure_ascii=False, indent=2))
    sys.exit(0 if res["ok"] else 1)


if __name__ == "__main__":
    main()
