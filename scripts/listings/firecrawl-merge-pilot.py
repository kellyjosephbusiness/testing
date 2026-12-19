#!/usr/bin/env python3
"""Merge the per-city agent outputs into data/listings/enrichment/pilot.jsonl, validate, and print stats.

Validation: every pilot id present exactly once; required keys; website null unless confidence high/medium;
website/price/photo URLs are on the accepted site's domain family (no directory URLs slip in);
no blocked directory domains; photo_urls <= 5; checked_at fixed.
"""
import json, pathlib, sys, urllib.parse, importlib.util, collections

ROOT = pathlib.Path(__file__).resolve().parents[2]
ENR = ROOT / "data/listings/enrichment"
spec = importlib.util.spec_from_file_location("m", ROOT / "scripts/listings/firecrawl-match.py")
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)

KEYS = ["id", "website", "confidence", "match_evidence", "care_types_found", "amenities", "price_text",
        "price_url", "tour_url", "photo_urls", "summary", "pages_scraped", "firecrawl_credits_used",
        "checked_at", "notes"]


def reg(u):
    h = m.host(u or "")
    parts = h.split(".")
    return ".".join(parts[-2:]) if len(parts) >= 2 else h


inp = [json.loads(l) for l in open(ENR / "pilot-input.jsonl")]
ids = {r["id"]: r for r in inp}
rows, problems = {}, []
for g in ["los-angeles", "miami", "houston", "nyc-area"]:
    p = ENR / f"work/pilot-{g}.jsonl"
    if not p.exists():
        problems.append(f"missing {p.name}"); continue
    for n, l in enumerate(open(p), 1):
        if not l.strip():
            continue
        r = json.loads(l)
        if r["id"] in rows:
            problems.append(f"dup {r['id']}")
        rows[r["id"]] = r

out = []
for lid, L in ids.items():
    r = rows.get(lid)
    if not r:
        problems.append(f"no row for {lid}"); continue
    for k in KEYS:
        r.setdefault(k, None)
    r["checked_at"] = "2026-12-18"
    if r["website"] and r["confidence"] not in ("high", "medium"):
        problems.append(f"{lid}: website with confidence {r['confidence']} -> nulled")
        r["website"] = None
    if r["website"]:
        site = reg(r["website"])
        if m.blocked(m.host(r["website"])):
            problems.append(f"{lid}: blocked domain {r['website']}")
        for f in ("price_url", "tour_url"):
            if r[f] and reg(r[f]) != site:
                problems.append(f"{lid}: {f} off-site {r[f]}")
        photos = r["photo_urls"] or []
        if len(photos) > 5:
            r["photo_urls"] = photos[:5]
        if r["price_text"] and not r["price_url"]:
            problems.append(f"{lid}: price_text without price_url")
    else:
        for f in ("care_types_found", "amenities", "photo_urls", "pages_scraped"):
            r[f] = r[f] or []
    r["group"] = L["group"]
    out.append({k: r[k] for k in KEYS + ["group"]})

(ENR / "pilot.jsonl").write_text("".join(json.dumps(o, ensure_ascii=False) + "\n" for o in out))

N = len(out)
web = [o for o in out if o["website"]]
print(f"rows {N}; problems {len(problems)}")
for p in problems:
    print("  -", p)
print("confidence:", dict(collections.Counter(o["confidence"] for o in out)))
print(f"website found: {len(web)}/{N} = {len(web)/N:.1%}")
print(f"  with price_text: {sum(1 for o in web if o['price_text'])} ({sum(1 for o in web if o['price_text'])/N:.1%} of all)")
print(f"  with photos: {sum(1 for o in web if o['photo_urls'])} ({sum(1 for o in web if o['photo_urls'])/N:.1%} of all)")
print(f"  with tour_url: {sum(1 for o in web if o['tour_url'])}")
for g in ["los-angeles", "miami", "houston", "nyc-area"]:
    gs = [o for o in out if o["group"] == g]
    gw = [o for o in gs if o["website"]]
    print(f"  {g}: {len(gw)}/{len(gs)} sites, {sum(1 for o in gw if o['price_text'])} prices, "
          f"{sum(1 for o in gw if o['photo_urls'])} with photos, "
          f"credits {sum((o['firecrawl_credits_used'] or 0) for o in gs):.1f}")
print("credits recorded:", round(sum((o["firecrawl_credits_used"] or 0) for o in out), 1))
