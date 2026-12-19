#!/usr/bin/env python3
"""Turn the Firecrawl job export (raw/search-export.json) into search-results.jsonl (one row per listing)."""
import json, collections, pathlib
ENR = pathlib.Path(__file__).resolve().parents[2] / "data/listings/enrichment"
d = json.load(open(ENR / "raw/search-export.json"))
print("pricing:", json.dumps(d["job"].get("pricing")))
by = collections.defaultdict(list); cred = {}; st = collections.Counter()
for r in d["rows"]:
    cred[r["tag"]] = r.get("billed_credits"); st[r["status"]] += 1
    if r.get("url"):
        by[r["tag"]].append({"url": r["url"], "title": r["title"], "description": r["description"]})
with open(ENR / "search-results.jsonl", "w") as f:
    for t in cred:
        f.write(json.dumps({"tag": t, "credits": cred[t], "web": by.get(t, [])}) + "\n")
print(len(cred), "listings;", sum(1 for t in cred if by.get(t)), "with results;", dict(st))
