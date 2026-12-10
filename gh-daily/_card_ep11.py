# -*- coding: utf-8 -*-
"""临时运行器（ep11 补卡）：仅把 fetch.api 换 curl 传输，逻辑复用 fetch.py。用完删。"""
import base64, json, subprocess, sys, math
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(r"D:\workbuddy_project\video\gh-daily")
sys.path.insert(0, str(ROOT))
import fetch  # noqa: E402

UA = "ZivAI-SkillDaily/1.0 (+research)"
CACHE = {}


def curl(url):
    p = subprocess.run(["curl", "-sS", "--max-time", "40", "-H", f"User-Agent: {UA}",
                        "-H", "Accept: application/vnd.github+json", url], capture_output=True)
    return p.stdout if p.returncode == 0 else None


def to_obj(path, raw=False):
    url = path if path.startswith("http") else fetch.API + path
    b = CACHE.get(url)
    if b is None:
        b = curl(url)
        CACHE[url] = b
    if not b:
        return None
    return b if raw else json.loads(b.decode())


fetch.api = lambda path, raw=False, retries=2: to_obj(path, raw)

REPO = "lackeyjb/playwright-skill"
EP = Path(r"D:\workbuddy_project\video\cache\ghq\ep11")
EP.mkdir(parents=True, exist_ok=True)

hist = json.loads((ROOT / "history/2026-12-08.json").read_text(encoding="utf-8"))
prev = json.loads((ROOT / "history/2026-12-06.json").read_text(encoding="utf-8"))["repos"]
m = hist["repos"][REPO]
delta = m["stars"] - prev[REPO]["stars"] if REPO in prev and prev[REPO].get("stars") else None
pool = json.loads((ROOT / "pool.json").read_text(encoding="utf-8"))
s = math.log10(max(m["stars"], 1)) * 30
s += min(delta or 0, 500) * 0.15
days = (datetime.now(timezone.utc) - datetime.fromisoformat(m["pushed"] + "T00:00:00+00:00")).days
s += max(0, 30 - days) * 0.8
s += len(pool[REPO]) * 5
x = {**m, "repo": REPO, "delta": delta, "score": round(s, 1)}
print("meta:", json.dumps(x, ensure_ascii=False))

paths = [f"/repos/{REPO}", f"/repos/{REPO}/git/trees/HEAD?recursive=1", f"/repos/{REPO}/readme",
         f"/repos/{REPO}/contents/skills/playwright-skill",
         f"/repos/{REPO}/contents/skills/playwright-skill/SKILL.md",
         f"/repos/{REPO}/contents/skills/playwright-skill/API_REFERENCE.md",
         f"/repos/{REPO}/contents/skills/playwright-skill/run.js",
         f"/repos/{REPO}/contents/skills/playwright-skill/lib/helpers.js",
         f"/repos/{REPO}/contents/skills/playwright-skill/package.json",
         f"/repos/{REPO}/contents/.claude-plugin/plugin.json",
         f"/repos/{REPO}/commits?per_page=1",
         f"/repos/{REPO}/releases?per_page=5"]


def one(p):
    to_obj(p)


with ThreadPoolExecutor(max_workers=5) as ex:
    list(ex.map(one, paths))

tree = to_obj(f"/repos/{REPO}/git/trees/HEAD?recursive=1")
(EP / "tree.json").write_text(json.dumps(tree, ensure_ascii=False, indent=1), encoding="utf-8")
print("tree total:", tree.get("total_count"), "truncated:", tree.get("truncated"))

def dump(api_path, out):
    d = to_obj(api_path)
    if d and d.get("content"):
        txt = base64.b64decode(d["content"]).decode("utf-8", "ignore")
        (EP / out).write_text(txt, encoding="utf-8")
        print(f"  saved {out} {len(txt)} chars")
        return txt
    print(f"  FAILED {api_path}")
    return ""


dump(f"/repos/{REPO}/readme", "README.md")
dump(f"/repos/{REPO}/contents/skills/playwright-skill/SKILL.md", "SKILL.md")
dump(f"/repos/{REPO}/contents/skills/playwright-skill/API_REFERENCE.md", "API_REFERENCE.md")
dump(f"/repos/{REPO}/contents/skills/playwright-skill/run.js", "run.js")
dump(f"/repos/{REPO}/contents/skills/playwright-skill/lib/helpers.js", "helpers.js")
dump(f"/repos/{REPO}/contents/skills/playwright-skill/package.json", "package.json")
dump(f"/repos/{REPO}/contents/.claude-plugin/plugin.json", "plugin.json")

card = fetch.make_card(x)
print("card saved:", card["repo"], card["stars"], card["delta"], card["score"], "paths", len(card["top_paths"]))
