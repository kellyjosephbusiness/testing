#!/usr/bin/env python3
"""Plan the full enrichment run for LARGER homes only (capacity >= 16) with care types
Assisted living / Memory care / CCRC, skipping listings already done in the pilot.
Writes data/listings/enrichment/batches/batch-NNN.jsonl (200 listings each) and
batches/search-ops-NNN.json (Firecrawl job search ops, one per listing). Free: no Firecrawl calls."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[2]
ENR = ROOT / "data/listings/enrichment"
d = json.load(open(ROOT / "data/listings/listings.json"))
T = {"Assisted living", "Memory care", "Continuing care (CCRC)"}
done = {json.loads(l)["id"] for l in open(ENR / "pilot.jsonl")}
todo = [r for r in d if T & set(r["care_types"]) and (r.get("capacity") or 0) >= 16 and r["id"] not in done]
todo.sort(key=lambda r: (-(r.get("capacity") or 0), r["state"], r["id"]))  # biggest first: most likely to have sites
out = ENR / "batches"; out.mkdir(exist_ok=True)
for i in range(0, len(todo), 200):
    n = i // 200 + 1
    chunk = todo[i:i + 200]
    (out / f"batch-{n:03d}.jsonl").write_text("".join(json.dumps(
        {"group": f"batch-{n:03d}", **{k: r.get(k) for k in ["id", "name", "care_types", "address", "city", "state", "zip", "phone", "capacity", "source"]}}) + "\n" for r in chunk))
    ops = [{"op": "search", "tag": r["id"][:64], "limit": 8,
            "query": re.sub(r"\s+", " ", f'{r["name"]} {r["address"]} {r["city"]} {r["state"]}').strip()} for r in chunk]
    (out / f"search-ops-{n:03d}.json").write_text(json.dumps(ops, separators=(",", ":")))
from collections import Counter
print(len(todo), "listings,", -(-len(todo) // 200), "batches")
print(Counter(r["state"] for r in todo).most_common(8))
print("capacity range batch 1:", todo[0]["capacity"], "-", todo[199]["capacity"], "| last batch min:", todo[-1]["capacity"])
