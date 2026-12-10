# -*- coding: utf-8 -*-
"""
GitHub Skill 日报 · 素材抓取器
--------------------------------
每天跑一次，产出一个「可发选题」候选池 + 每条的完整素材包。

设计约束（实测得出，很重要）：
  1. api.github.com 可用；**raw.githubusercontent.com 在本机被墙（HTTP 000）**
     → 读 README 必须走 /repos/{o}/{r}/readme（返回 base64），不能用 raw 域名
  2. 无 Token 时 core=60 次/小时、search=10 次/小时
     → 因此**不用 search API 发现新项目**（太贵），改为解析 awesome 列表 README
     → 每个仓库消耗 2 次：元数据 1 次 + 结构树 1 次（README 可选 +1）
  3. OG 图走 opengraph.githubassets.com，**不消耗 API 配额**

用法:
    python fetch.py                 # 正常跑，更新候选池 + 生成今日选题卡
    python fetch.py --repos 5       # 只给前 5 个候选拉详情（省配额）
    python fetch.py --no-detail     # 只刷新候选池与历史快照，不拉详情
"""
import argparse, base64, json, re, sys, time, urllib.error, urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
(HIST_DIR := ROOT / "history").mkdir(exist_ok=True)
(CAND_DIR := ROOT / "candidates").mkdir(exist_ok=True)
(ASSET_DIR := ROOT / "assets").mkdir(exist_ok=True)
SEEN_FILE = ROOT / "seen.json"
POOL_FILE = ROOT / "pool.json"

UA = "ZivAI-SkillDaily/1.0 (+research)"
API = "https://api.github.com"
OG = "https://opengraph.githubassets.com/1"

# ---- 候选来源：awesome 精选列表 + 官方组织 -------------------------------
README_SOURCES = [
    ("VoltAgent/awesome-agent-skills", "社区精选索引 1000+"),
    ("ComposioHQ/awesome-claude-skills", "最热 awesome 列表"),
    ("travisvn/awesome-claude-skills", "工作流定制精选"),
    ("libukai/awesome-agent-skills", "中文终极指南"),
]
DIR_SOURCES = [
    ("anthropics/skills", ""),            # Anthropic 官方
    ("openai/skills", ".curated"),        # OpenAI 官方精选层
    ("vercel-labs/agent-skills", ""),     # Vercel 官方
]

# 明确排除：索引仓库/素材仓库本身，不作为「推荐对象」
BLOCK = {
    "VoltAgent/awesome-agent-skills", "ComposioHQ/awesome-claude-skills",
    "travisvn/awesome-claude-skills", "libukai/awesome-agent-skills",
    "anthropics/skills", "openai/skills", "vercel-labs/agent-skills",
    "anthropics/claude-code", "openai/codex",
}

REPO_RE = re.compile(r"github\.com/([A-Za-z0-9_.-]+)/([A-Za-z0-9_.-]+)")

_quota = {"used": 0}


def api(path, *, raw=False, retries=2):
    """GET api.github.com。raw=True 返回 bytes（用于下载二进制）。"""
    url = path if path.startswith("http") else API + path
    for i in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": UA,
                "Accept": "application/vnd.github+json",
            })
            if tok := __import__("os").environ.get("GITHUB_TOKEN"):
                req.add_header("Authorization", f"Bearer {tok}")
            with urllib.request.urlopen(req, timeout=30) as f:
                body = f.read()
                remaining = f.headers.get("X-RateLimit-Remaining")
                if remaining is not None:
                    _quota["left"] = int(remaining)
                _quota["used"] += 1 if "api.github.com" in url else 0
                return body if raw else json.loads(body.decode())
        except urllib.error.HTTPError as e:
            if e.code in (403, 429) and i < retries:
                time.sleep(20)          # 撞限额，等一下再试
                continue
            return None
        except Exception:
            if i < retries:
                time.sleep(3)
                continue
            return None
    return None


def norm(rp):
    return rp.strip().strip("/").replace(".git", "")


def parse_owner_repo(text):
    """从 README 文本里抽出所有 owner/repo。"""
    out = []
    for m in REPO_RE.finditer(text):
        o, r = m.group(1), m.group(2)
        r = r.split("#")[0].split("?")[0]
        if r in ("", "sponsors", "trending"):
            continue
        # 过滤非仓库路径
        if o in ("features", "topics", "collections", "about", "pricing"):
            continue
        rp = f"{o}/{r}"
        if rp not in BLOCK:
            out.append(rp)
    return out


def build_pool():
    """解析候选来源，产出候选池（去重、保序）。"""
    pool, stats = {}, []
    for rp, label in README_SOURCES:
        d = api(f"/repos/{rp}/readme")
        if not d or not d.get("content"):
            stats.append((rp, 0, "读取失败")); continue
        txt = base64.b64decode(d["content"]).decode("utf-8", "ignore")
        found = parse_owner_repo(txt)
        for x in found:
            pool.setdefault(x, set()).add(label)
        stats.append((rp, len(found), label))

    for rp, sub in DIR_SOURCES:
        d = api(f"/repos/{rp}/contents/{sub}")
        if not isinstance(d, list):
            stats.append((rp + "/" + sub, 0, "读取失败")); continue
        found = [norm(f"{rp}/{it['name']}") for it in d if it["type"] == "dir"]
        for x in found:
            pool.setdefault(x, set()).add("官方出品")
        stats.append((rp + ("/"+sub if sub else ""), len(found), "官方目录"))

    pool = {k: sorted(v) for k, v in pool.items()}
    POOL_FILE.write_text(json.dumps(pool, ensure_ascii=False, indent=1), encoding="utf-8")
    print("── 候选池 ─────────────────────────────")
    for rp, n, label in stats:
        print(f"   {rp:<42} {n:>3} 条  ({label})")
    print(f"   → 去重后候选池共 {len(pool)} 个仓库\n")
    return pool


def snapshot_and_score(pool, detail_n, pool_limit=25):
    """
    ① 每个候选拉一次元数据（1 次 API/repo）
    ② 与 history/ 里的上次快照对比，算出 Δstars（这是「每日推荐」的核心卖点）
    ③ 打分排序

    pool_limit: **关键**。无 Token 时每小时只有 60 次调用，
    所以不能把整个候选池（常 200+ 个）全拉一遍，只取优先级最高的前 N 个。
    配了 GITHUB_TOKEN 后可以把这个值调大到 200+。
    """
    today = datetime.now().strftime("%Y-%m-%d")
    prev_files = sorted(p for p in HIST_DIR.glob("*.json") if p.stem < today)
    prev = {}
    if prev_files:
        prev = json.loads(prev_files[-1].read_text(encoding="utf-8")).get("repos", {})
        print(f"── 对比基线：{prev_files[-1].stem}（{len(prev)} 个仓库）\n")

    # 省配额：优先拉「被多个来源推荐」的，再按名字稳定排序
    targets = sorted(pool, key=lambda rp: (-len(pool[rp]), rp))[:pool_limit]
    cur, scored = {}, []
    for rp in targets:
        d = api(f"/repos/{rp}")
        if not d or "stargazers_count" not in d:
            continue
        cur[rp] = {
            "stars": d["stargazers_count"], "forks": d["forks_count"],
            "pushed": d.get("pushed_at", "")[:10], "created": d.get("created_at", "")[:10],
            "desc": (d.get("description") or "").strip(),
            "lang": d.get("language"), "topics": d.get("topics", []),
            "license": (d.get("license") or {}).get("spdx_id"),
            "sources": pool[rp],
        }
        delta = None
        if rp in prev and prev[rp].get("stars"):
            delta = d["stargazers_count"] - prev[rp]["stars"]
        # 势能分：绝对热度(对数) + 增长 + 新鲜度
        import math
        s = math.log10(max(d["stargazers_count"], 1)) * 30
        s += min(delta or 0, 500) * 0.15          # 真实日增（有基线才算）
        pushed = (d.get("pushed_at") or "")[:10]
        if pushed:
            days = (datetime.now(timezone.utc) - datetime.fromisoformat(pushed + "T00:00:00+00:00")).days
            s += max(0, 30 - days) * 0.8           # 最近更新加权
        s += len(pool[rp]) * 5                     # 多来源交叉验证
        scored.append({**cur[rp], "repo": rp, "delta": delta, "score": round(s, 1)})

    scored.sort(key=lambda x: -x["score"])
    (HIST_DIR / f"{today}.json").write_text(
        json.dumps({"date": today, "repos": cur}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"── 已存快照 history/{today}.json（{len(cur)} 个仓库）")
    print(f"── 本次耗尽 API 调用 ≈ {_quota['used']} 次，剩余额度 {_quota.get('left','?')}\n")

    print(f"── 今日候选 TOP {min(len(scored), 15)} ─────────────")
    for x in scored[:15]:
        dd = f"+{x['delta']}" if x["delta"] is not None else "  —"
        print(f"   {x['score']:>6.1f}  ⭐{x['stars']:>7,}  Δ{dd:>6}  {x['repo']:<44} {x['desc'][:38]}")

    # 给前 N 名生成「选题卡」（含封面图 + 结构树）
    print(f"\n── 为前 {detail_n} 名拉详情素材 ─────────────")
    for x in scored[:detail_n]:
        make_card(x)
    return scored


def make_card(x):
    """生成一条可发选题的完整素材包：OG 图 + 项目结构 + README 摘要。"""
    rp = x["repo"]
    slug = rp.replace("/", "__")
    got = []

    # ① 官方封面图（不耗 API 配额）
    img = api(f"{OG}/{rp}", raw=True)
    if isinstance(img, bytes) and img[:4] == b"\x89PNG":
        p = ASSET_DIR / f"{slug}.png"
        p.write_bytes(img)
        got.append(f"封面图 {len(img)//1024}KB")

    # ② 项目结构树（1 次）
    tree = api(f"/repos/{rp}/git/trees/HEAD?recursive=1")
    paths = []
    if tree and tree.get("tree"):
        paths = [t["path"] for t in tree["tree"]][:400]
        got.append(f"结构树 {tree.get('total_count', len(paths))} 项")

    # ③ README（1 次）—— 只留结构，不整篇搬运（改写用）
    rm = api(f"/repos/{rp}/readme")
    head, install = "", ""
    if rm and rm.get("content"):
        txt = base64.b64decode(rm["content"]).decode("utf-8", "ignore")
        lines = [l.rstrip() for l in txt.split("\n")]
        head = "\n".join(l for l in lines[:60] if l.strip())[:1200]
        m = re.search(r"(?im)^#{1,3}\s*.*(install|installation|getting started|安装|快速开始).*$", txt)
        if m:
            i = txt[:m.start()].count("\n")
            install = "\n".join(l for l in lines[i:i + 18] if l.strip())[:900]
        got.append(f"README {len(txt)}字")

    card = {
        "repo": rp, "url": f"https://github.com/{rp}",
        "stars": x["stars"], "delta": x["delta"], "forks": x["forks"],
        "desc": x["desc"], "lang": x["lang"], "license": x["license"],
        "pushed": x["pushed"], "created": x["created"], "topics": x["topics"],
        "sources": x["sources"], "score": x["score"],
        "cover": f"assets/{slug}.png" if (ASSET_DIR / f"{slug}.png").exists() else None,
        "cover_url": f"{OG}/{rp}",
        "top_paths": paths[:60],
        "readme_head": head, "readme_install": install,
    }
    (CAND_DIR / f"{slug}.json").write_text(
        json.dumps(card, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"   ✓ {rp:<44} {', '.join(got)}")
    return card


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repos", type=int, default=3, help="为前 N 名候选拉详情")
    ap.add_argument("--pool-limit", type=int, default=25,
                    help="最多为多少个候选拉元数据（无 Token 时别超过 25）")
    ap.add_argument("--no-detail", action="store_true")
    ap.add_argument("--refresh-pool", action="store_true", help="强制重建候选池")
    a = ap.parse_args()

    print("═" * 66)
    print(f" GitHub Skill 日报 · {datetime.now():%Y-%m-%d %H:%M}")
    print("═" * 66 + "\n")

    pool = None
    if POOL_FILE.exists() and not a.refresh_pool:
        pool = json.loads(POOL_FILE.read_text(encoding="utf-8"))
        print(f"── 复用候选池 pool.json（{len(pool)} 个）·加 --refresh-pool 可重建\n")
    if not pool:
        pool = build_pool()

    scored = snapshot_and_score(pool, 0 if a.no_detail else a.repos, a.pool_limit)
    if not a.no_detail and scored:
        top = scored[0]
        print(f"\n★ 今日首选：{top['repo']}  ⭐{top['stars']:,}"
              + (f"（日增 {top['delta']:+}）" if top["delta"] is not None else ""))
        print(f"   {top['desc']}")
        print(f"   → 选题卡：candidates/{top['repo'].replace('/', '__')}.json")
    if _quota.get("left") is not None and _quota["left"] < 10:
        print(f"\n⚠️  GitHub API 剩余额度仅 {_quota['left']}。建议配置 GITHUB_TOKEN 环境变量"
              f"（免费，额度从 60/小时 提到 5000/小时）。")


if __name__ == "__main__":
    main()
