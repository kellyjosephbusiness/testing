#!/usr/bin/env python3
"""Build Firecrawl job 'search' ops (one per pilot listing) -> enrichment/search-ops.json.
Query = name + street + city + state; known directories/aggregators are excluded at search time
and filtered again in firecrawl-match.py."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
EXCLUDE = ["aplaceformom.com", "caring.com", "seniorly.com", "senioradvisor.com", "assistedliving.org",
           "yelp.com", "facebook.com", "seniors.fyi", "findrcfe.com", "carescout.com", "seniorhousingnet.com",
           "assistedlivingfacilities.org", "payingforseniorcare.com", "seniorcarefinder.com", "agingcare.com",
           "medicare.gov", "linkedin.com", "mapquest.com", "instagram.com", "after55.com", "senioradvice.com",
           "theseniorlist.com", "seniorliving.org", "assistedliving.com", "familyassets.com", "care.com",
           "bbb.org", "yellowpages.com", "manta.com", "chamberofcommerce.com", "npiprofile.com", "nursa.com",
           "glassdoor.com", "indeed.com", "zillow.com", "loopnet.com", "nextdoor.com", "homeandhealthcare.org"]
rows = [json.loads(l) for l in open(ROOT / "data/listings/enrichment/pilot-input.jsonl")]
n = int(sys.argv[1]) if len(sys.argv) > 1 else len(rows)
ops = [{"op": "search", "tag": r["id"][:64], "limit": 6,
        "query": f'{r["name"]} {r["address"]} {r["city"]} {r["state"]}',
        "excludeDomains": EXCLUDE} for r in rows[:n]]
(ROOT / "data/listings/enrichment/search-ops.json").write_text(json.dumps(ops))
print(len(ops), "ops;", len(json.dumps(ops)), "bytes")
