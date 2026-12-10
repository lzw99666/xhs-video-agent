# -*- coding: utf-8 -*-
"""
仅通过本地 xiaohongshu-mcp (http://localhost:18060/mcp) 发布图文笔记。
发布前强制运行 preflight.py；任一项不通过直接拒绝发布。
"""
import argparse
import json
import shutil
import sys
import urllib.request
from datetime import datetime
from pathlib import Path

from preflight import LOG_PATH, MCP_URL, ROOT, run_preflight


def mcp_call(tool_name: str, arguments: dict, timeout: int = 240):
    payload = json.dumps({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {"name": tool_name, "arguments": arguments},
    }, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        MCP_URL,
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8", "Accept": "application/json, text/event-stream"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def append_log(manifest: dict, raw_resp: str):
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    tags_str = "/".join(manifest.get("tags", []))
    entry = (
        f"\n\n## {now_str} · X 热点图文（{manifest.get('slug', 'hot-card')} · MCP 自动发布）\n\n"
        f"- 通道：`publish_content`（`http://localhost:18060/mcp`，已过 `tools/x-hot-cards/preflight.py`）\n"
        f"- 标题：「{manifest['title']}」（{len(manifest['title'])} 字），tags：{tags_str}\n"
        f"- 配图：{len(manifest['images'])} 张（`{Path(manifest['images'][0]).parent}`）\n"
        f"- 返回：`{raw_resp.strip()[:300]}`\n"
    )
    with LOG_PATH.open("a", encoding="utf-8") as f:
        f.write(entry)


def cleanup_episode_dir(manifest_path: Path):
    """发布成功后，自动清理 cache/x-hot-cards/<episode> 下的不可复用临时素材与成图。"""
    ep_dir = manifest_path.parent.resolve()
    cache_root = (ROOT / "cache" / "x-hot-cards").resolve()
    try:
        ep_dir.relative_to(cache_root)
    except ValueError:
        print(f"[CLEANUP_SKIP] 目录不在 cache/x-hot-cards 下，跳过自动删除: {ep_dir}")
        return
    if ep_dir == cache_root:
        return
    shutil.rmtree(ep_dir, ignore_errors=True)
    print(f"[CLEANUP_DONE] 已自动清理不可复用素材目录: {ep_dir}")


def main():
    ap = argparse.ArgumentParser(description="过 preflight 后经 MCP 发布小红书图文")
    ap.add_argument("--manifest", required=True)
    ap.add_argument("--max-per-day", type=int, default=6)
    ap.add_argument("--min-interval-hours", type=float, default=1.5)
    ap.add_argument("--dry-run", action="store_true", help="仅跑 preflight，不实际发布")
    ap.add_argument("--keep-files", action="store_true", help="保留临时素材目录（默认发布成功后自动清理）")
    args = ap.parse_args()

    manifest_path = Path(args.manifest).resolve()
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    check = run_preflight(
        title=manifest.get("title", ""),
        body=manifest.get("body", ""),
        tags=manifest.get("tags", []),
        images=manifest.get("images", []),
        max_per_day=args.max_per_day,
        min_interval_hours=args.min_interval_hours,
    )
    print("[PREFLIGHT]", json.dumps(check, ensure_ascii=False))
    if not check["ok"]:
        print("[BLOCKED] preflight 未通过，拒绝发布。", file=sys.stderr)
        sys.exit(1)

    if args.dry_run:
        print("[DRY-RUN] preflight 通过，未调用发布接口。")
        return

    raw = mcp_call("publish_content", {
        "title": manifest["title"],
        "content": manifest["body"],
        "images": manifest["images"],
        "tags": manifest["tags"],
    })
    print("[MCP_RESPONSE]", raw)
    is_ok = ('"isError":true' not in raw.replace(" ", "")) and ("发布失败" not in raw) and ("发布成功" in raw or "发布完成" in raw)
    if not is_ok:
        print("[FAILED] MCP 未返回发布成功，不写入 log.md。", file=sys.stderr)
        sys.exit(1)
    append_log(manifest, raw)
    print("[DONE] 已写入 log.md。")
    if not args.keep_files:
        cleanup_episode_dir(manifest_path)


if __name__ == "__main__":
    main()
