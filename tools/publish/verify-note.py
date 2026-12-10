#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""verify-note.py —— 发布后回读校验（2026-10-25 新增）

背景：2026-10-25 exp10/exp11 两条笔记发布后，标题与正文中的中文全部变成 '?'。
根因是 PowerShell 5.1 把 UTF-8 的 JSON 字符串交给 Invoke-WebRequest 时会按 ANSI
编码发送，服务端按 UTF-8 解码，汉字全部塌成 U+003F。发布接口当时返回"成功"，
mcp_call.ps1 只打印长度，没有任何内容校验 → 两条乱码笔记就这么上线了。

本脚本在发布后从平台**回读**笔记，机械断言：
  1. 标题非空且不含 '?'；
  2. 标题与预期标题一致（去掉空格后比较）；
  3. 正文首段非空且不含 '?'；
  4. 正文中文字符数 ≥ min-cjk（默认 20）。

用法：
  python tools\\publish\\verify-note.py --note-id 6addb694000000003302ae47 \
      --title "3 个免费工具，把资料喂给 AI"
  python tools\\publish\\verify-note.py --latest 2            # 校验主页最新两条

退出码：0 = 全部通过；1 = 有校验失败（该笔记必须删除重发）；2 = 参数/环境错误

注意：MCP 无删除接口，失败时只能由账号所有者在 App 内删除后重发。
"""
import argparse
import json
import os
import re
import sys
import urllib.request

MCP_URL = os.environ.get("MCP_URL", "http://localhost:18060/mcp")


def post(payload, sid=None, timeout=120):
    headers = {"Content-Type": "application/json",
               "Accept": "application/json, text/event-stream"}
    if sid:
        headers["Mcp-Session-Id"] = sid
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(MCP_URL, data=data, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        body = resp.read().decode("utf-8", "strict")
        return body, (resp.headers.get("Mcp-Session-Id") or sid)


def parse_sse(body):
    if body.startswith("data: ") or "\ndata: " in body:
        lines = [l[6:] for l in body.splitlines() if l.startswith("data: ")]
        if lines:
            return json.loads(lines[-1])
    return json.loads(body)


def tool_call(sid, name, args, i):
    body, sid = post({"jsonrpc": "2.0", "id": i, "method": "tools/call",
                      "params": {"name": name, "arguments": args}}, sid)
    return parse_sse(body), sid


def norm(s):
    return re.sub(r"\s+", "", s or "")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--note-id", action="append", default=[])
    ap.add_argument("--title", action="append", default=[])
    ap.add_argument("--latest", type=int, default=0)
    ap.add_argument("--min-cjk", type=int, default=20)
    a = ap.parse_args()

    try:
        body, sid = post({"jsonrpc": "2.0", "id": 1, "method": "initialize",
                          "params": {"protocolVersion": "2024-11-05", "capabilities": {},
                                     "clientInfo": {"name": "verify-note", "version": "1.0"}}})
        post({"jsonrpc": "2.0", "method": "notifications/initialized"}, sid)
        prof, sid = tool_call(sid, "get_my_profile", {}, 2)
    except Exception as e:
        print("ERROR: 无法连接 MCP (%s)：%s" % (MCP_URL, e))
        return 2

    feeds = json.loads(prof["result"]["content"][0]["text"])["feeds"]
    tokens = {f["id"]: f.get("xsecToken") for f in feeds}

    targets = list(a.note_id)
    if a.latest:
        targets = [f["id"] for f in feeds[:a.latest]]
    if not targets:
        print("ERROR: 需要 --note-id 或 --latest")
        return 2

    expected = {}
    for spec in a.title:
        # 允许 "note_id=标题" 的形式
        if "=" in spec:
            k, v = spec.split("=", 1)
            expected[k] = v
    bad = 0
    for nid in targets:
        detail, sid = tool_call(sid, "get_feed_detail",
                                {"feed_id": nid, "xsec_token": tokens.get(nid)}, 3)
        note = json.loads(detail["result"]["content"][0]["text"]).get("data", {}).get("note", {})
        title = note.get("title") or ""
        desc = note.get("desc") or ""
        problems = []
        if not title.strip():
            problems.append("标题为空")
        elif "?" in title:
            problems.append("标题含 '?'（疑似编码损坏）")
        if "?" in desc:
            problems.append("正文含 '?'（疑似编码损坏）")
        if len(re.findall(r"[\u4e00-\u9fff]", desc)) < a.min_cjk:
            problems.append("正文中文 < %d 字" % a.min_cjk)
        exp = expected.get(nid)
        if exp and norm(exp) != norm(title):
            problems.append("标题与预期不一致：平台=%r 预期=%r" % (title, exp))

        if problems:
            bad += 1
            print("FAIL %s" % nid)
            for p in problems:
                print("     - " + p)
            print("     平台标题: %r" % title)
            print("     正文开头: %r" % desc[:40])
        else:
            print("PASS %s  标题=%r  正文中文字数=%d"
                  % (nid, title, len(re.findall(r"[\u4e00-\u9fff]", desc))))

    if bad:
        print("RESULT: FAIL (%d/%d) —— 该笔记必须 App 内删除后重发" % (bad, len(targets)))
        return 1
    print("RESULT: PASS (%d/%d)" % (len(targets), len(targets)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
