"""Build the compact listings index the website reads at runtime.

Input:  data/listings/listings.json  (from merge.py)
Also:  data/listings/details-extras.json (from build-details.py): chain, year, county, ownership, highlights.
       data/listings/enrichment/pilot.jsonl and work/pilot-*.jsonl (Firecrawl results), if present.
        Only high-confidence matches are used (medium ones need a manual check first). Photo URLs are NOT published: community
        photos need the owner's permission first.
Output: data/listings/site/index.json  - one compact record per listing
        data/listings/site/zips.json   - ZIP -> [lat, lng] centre, averaged from geocoded listings

Run: python3 -I scripts/listings/build-site-index.py
"""

import json
import pathlib
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = ROOT / "data/listings/listings.json"
OUT = ROOT / "data/listings/site"

# Short, plain-language description of where each record comes from.
SOURCE_LABELS = {
    "cms-nursing-homes": "Medicare-certified nursing home (CMS Care Compare)",
    "cms-home-health": "Medicare-certified home health agency (CMS Care Compare)",
    "cms-hospice": "Medicare-certified hospice (CMS Care Compare)",
    "ca-rcfe": "Licensed by the California Department of Social Services",
    "fl-alf": "Licensed by the Florida Agency for Health Care Administration",
    "tx-alf": "Licensed by Texas Health and Human Services",
    "ny-acf": "Licensed by the New York State Department of Health",
}


ENRICH = ROOT / "data/listings/enrichment"


def load_enrichment() -> dict[str, dict]:
    """Firecrawl results by listing id. The final pilot.jsonl wins over per-city work files."""
    files = sorted((ENRICH / "work").glob("pilot-*.jsonl")) + [ENRICH / "pilot.jsonl"]
    out: dict[str, dict] = {}
    for f in files:
        if not f.exists():
            continue
        for line in f.read_text().splitlines():
            if not line.strip():
                continue
            e = json.loads(line)
            if e.get("website") and e.get("confidence") == "high":
                out[e["id"]] = e
    return out


def main() -> None:
    rows = json.loads(SRC.read_text())
    enrich = load_enrichment()
    extras_path = ROOT / "data/listings/details-extras.json"
    extras = json.loads(extras_path.read_text()) if extras_path.exists() else {}
    sums: dict[str, list[float]] = defaultdict(lambda: [0.0, 0.0, 0])
    for r in rows:
        if r.get("lat") is not None and r.get("lng") is not None and r.get("zip"):
            s = sums[r["zip"]]
            s[0] += r["lat"]
            s[1] += r["lng"]
            s[2] += 1
    zips = {z: [round(a / n, 4), round(b / n, 4)] for z, (a, b, n) in sums.items()}

    out = []
    used = 0
    for r in rows:
        lat, lng = r.get("lat"), r.get("lng")
        e = next((enrich[i] for i in r.get("merged_ids", [r["id"]]) if i in enrich), None)
        used += e is not None
        out.append(
            {
                "s": r["slug"],
                "n": r["name"],
                "c": r["care_types"],
                "a": r["address"],
                "ci": r["city"],
                "st": r["state"],
                "z": r["zip"],
                "p": r.get("phone"),
                "w": (e or {}).get("website") or r.get("website"),
                "r": r.get("cms_rating"),
                "cap": r.get("capacity"),
                "ln": r.get("license_number"),
                "ls": r.get("license_status"),
                "src": [SOURCE_LABELS.get(x, x) for x in r["source"]],
                "u": r.get("source_urls") or [r.get("source_url")],
                "g": [round(lat, 5), round(lng, 5)] if lat is not None and lng is not None else None,
                "d": r.get("retrieved_at"),
                **{k: v for k, v in extras.get(r["slug"], {}).items() if v},
                **(
                    {
                        "x": {
                            "sm": e.get("summary"),
                            "am": e.get("amenities") or [],
                            "pr": e.get("price_text"),
                            "pu": e.get("price_url"),
                            "tu": e.get("tour_url"),
                            "ck": e.get("checked_at"),
                        }
                    }
                    if e
                    else {}
                ),
            }
        )
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "index.json").write_text(json.dumps(out, separators=(",", ":")))
    (OUT / "zips.json").write_text(json.dumps(zips, separators=(",", ":")))
    print(f"{len(out)} listings, {len(zips)} ZIP centres, {used} enriched from community websites")


if __name__ == "__main__":
    main()
