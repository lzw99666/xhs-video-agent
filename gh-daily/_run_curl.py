# -*- coding: utf-8 -*-
"""临时运行器：仅把 fetch.api 换成 curl 传输（python 出口 IP 被 403），逻辑全部复用 fetch.py。用完删。"""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(r"D:\workbuddy_project\video\gh-daily")
sys.path.insert(0, str(ROOT))
import fetch  # noqa: E402

UA = "ZivAI-SkillDaily/1.0 (+research)"
CACHE = {}


def curl(url):
    p = subprocess.run(
        ["curl", "-sS", "--max-time", "40", "-H", f"User-Agent: {UA}",
         "-H", "Accept: application/vnd.github+json", url],
        capture_output=True)
    if p.returncode != 0:
        return None
    return p.stdout


def to_obj(path, raw):
    url = path if path.startswith("http") else fetch.API + path
    b = CACHE.get(url)
    if b is None:
        b = curl(url)
    if not b:
        return None
    if raw:
        return b
    try:
        return json.loads(b.decode())
    except Exception:
        return None


def api(path, *, raw=False, retries=2):
    return to_obj(path, raw)


fetch.api = api


def prefetch(paths, workers=5):
    def one(p):
        url = p if p.startswith("http") else fetch.API + p
        if url in CACHE:
            return
        CACHE[url] = curl(url)
    with ThreadPoolExecutor(max_workers=workers) as ex:
        list(ex.map(one, paths))


pool = json.loads((ROOT / "pool.json").read_text(encoding="utf-8"))
targets = sorted(pool, key=lambda rp: (-len(pool[rp]), rp))[:30]
print(f"pool={len(pool)} targets={len(targets)}", flush=True)
prefetch([f"/repos/{rp}" for rp in targets])

scored = fetch.snapshot_and_score(pool, 0, 30)
top6 = scored[:6]
paths = []
for x in top6:
    rp = x["repo"]
    paths += [f"{fetch.OG}/{rp}", f"/repos/{rp}/git/trees/HEAD?recursive=1", f"/repos/{rp}/readme"]
prefetch(paths)

print("\n── 为前 6 名拉详情素材 ─────────────", flush=True)
for x in top6:
    fetch.make_card(x)
