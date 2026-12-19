#!/usr/bin/env python3
"""Pick the 200-listing Firecrawl pilot sample (50 each: LA, Miami, Houston, NYC area).
Deterministic (seeded) random sample of assisted living / memory care / CCRC listings.
Writes data/listings/enrichment/pilot-input.jsonl."""
import json, random, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
d = json.load(open(ROOT / "data/listings/listings.json"))
T = {"Assisted living", "Memory care", "Continuing care (CCRC)"}
NYC = {"new york", "brooklyn", "bronx", "staten island", "far rockaway", "flushing", "queens",
       "jamaica", "astoria", "long island city", "rego park", "forest hills", "arverne",
       "rockaway park", "bayside", "elmhurst", "jackson heights", "woodside", "corona",
       "kew gardens", "fresh meadows", "whitestone", "ozone park", "richmond hill", "yonkers",
       "new rochelle", "mount vernon", "white plains", "lynbrook", "long beach", "hempstead",
       "valley stream", "great neck", "glen cove", "east meadow", "oceanside", "rockville centre",
       "west hempstead", "freeport", "baldwin", "merrick", "far rockaway", "scarsdale",
       "ardsley", "tarrytown", "port chester", "rye", "mamaroneck", "hastings on hudson",
       "dobbs ferry", "pelham", "bronxville", "sleepy hollow", "elmsford"}
groups = {
    "los-angeles": lambda r: r["state"] == "CA" and r["city"].lower() == "los angeles",
    "miami": lambda r: r["state"] == "FL" and r["city"].lower() == "miami",
    "houston": lambda r: r["state"] == "TX" and r["city"].lower() == "houston",
    "nyc-area": lambda r: r["state"] == "NY" and r["city"].lower() in NYC,
}
rng = random.Random(20261218)
out = []
for g, fn in groups.items():
    pool = sorted([r for r in d if T & set(r["care_types"]) and fn(r)], key=lambda r: r["id"])
    pick = rng.sample(pool, min(50, len(pool)))
    print(g, len(pool), "->", len(pick))
    for r in pick:
        out.append({"group": g, **{k: r.get(k) for k in ["id", "name", "care_types", "address", "city", "state", "zip", "phone", "capacity", "source"]}})
p = ROOT / "data/listings/enrichment/pilot-input.jsonl"
p.write_text("".join(json.dumps(r) + "\n" for r in out))
print("wrote", len(out), p)
