#!/usr/bin/env python3
"""Merge normalized senior-care listings into one deduplicated dataset.

Run with:  python3 -I scripts/listings/merge.py   (from ai-website-cloner/)

Inputs : data/listings/normalized/*.json  (one array of records per source)
Outputs: data/listings/listings.json      (array of merged records)
         data/listings/stats.json         (counts and field coverage)

Dedupe rule: records with the same normalized street address + 5-digit ZIP are
candidates for merging. Within such a group, records are merged only when their
names are compatible (token overlap), because many unrelated providers share an
office building or a hospital campus (e.g. a home health agency and a hospice
in the same suite block). Address groups with incompatible names are kept as
separate records and counted in stats.json as "address_collisions_kept_separate".
"""

import glob
import json
import os
import re
import sys
from collections import Counter, OrderedDict, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
IN_DIR = os.path.join(ROOT, "data", "listings", "normalized")
OUT_LISTINGS = os.path.join(ROOT, "data", "listings", "listings.json")
OUT_STATS = os.path.join(ROOT, "data", "listings", "stats.json")

# Source order defines priority: "earliest" source wins for license fields,
# name and other scalar fields (null fields are back-filled from later ones).
SOURCE_ORDER = [
    "cms-nursing-homes",
    "cms-home-health",
    "cms-hospice",
    "ca-rcfe",
    "fl-alf",
    "tx-alf",
    "ny-acf",
]
CMS_SOURCES = {"cms-nursing-homes", "cms-home-health", "cms-hospice"}
LICENSE_FIELDS = ["license_number", "license_state", "license_status"]
FILL_FIELDS = ["lat", "lng", "phone", "website", "capacity"]

# ---------------------------------------------------------------- addresses

STREET_ABBR = {
    "street": "st", "str": "st", "avenue": "ave", "av": "ave", "avn": "ave",
    "road": "rd", "drive": "dr", "drv": "dr", "boulevard": "blvd", "blv": "blvd",
    "lane": "ln", "court": "ct", "crt": "ct", "place": "pl", "parkway": "pkwy",
    "pky": "pkwy", "highway": "hwy", "hiway": "hwy", "circle": "cir",
    "terrace": "ter", "trail": "trl", "square": "sq", "way": "way",
    "expressway": "expy", "freeway": "fwy", "turnpike": "tpke", "center": "ctr",
    "centre": "ctr", "plaza": "plz", "point": "pt", "pointe": "pt",
    "mount": "mt", "fort": "ft", "saint": "st", "route": "rte", "rt": "rte",
    "extension": "ext", "crossing": "xing", "heights": "hts", "loop": "loop",
    "north": "n", "south": "s", "east": "e", "west": "w",
    "northeast": "ne", "northwest": "nw", "southeast": "se", "southwest": "sw",
    "first": "1st", "second": "2nd", "third": "3rd", "fourth": "4th",
    "fifth": "5th", "sixth": "6th", "seventh": "7th", "eighth": "8th",
    "ninth": "9th", "tenth": "10th",
}
UNIT_WORDS = r"(?:suite|ste|unit|apt|apartment|bldg|building|rm|room|fl|floor|#|no|number|lot|space|spc|dept|po box)"
UNIT_RE = re.compile(r"(?:,|\s)\s*" + UNIT_WORDS + r"\.?\s*[#:]?\s*[a-z0-9\-]+.*$")
HASH_RE = re.compile(r"\s#\s*[a-z0-9\-]+.*$")


def norm_address(addr):
    if not addr:
        return ""
    s = str(addr).lower().strip()
    s = s.replace("&", " and ")
    # strip trailing unit/suite designators ("Suite 19a", "Ste. 200", "# 4", ", Unit B")
    s = UNIT_RE.sub("", " " + s).strip()
    s = HASH_RE.sub("", " " + s).strip()
    s = re.sub(r"[^a-z0-9 ]+", " ", s)
    toks = [STREET_ABBR.get(t, t) for t in s.split()]
    # drop a dangling ordinal suffix split off by punctuation ("1 st" stays "1 st"
    # only when not already merged; harmless either way)
    return " ".join(toks)


# -------------------------------------------------------------------- names

NAME_STOP = {
    "the", "of", "at", "and", "a", "an", "in", "on", "for", "by",
    "inc", "llc", "lp", "llp", "ltd", "corp", "corporation", "co", "company",
    "pc", "pllc", "dba", "d", "b", "na",
    "center", "centre", "ctr", "care", "home", "homes", "health", "healthcare",
    "hospice", "nursing", "rehabilitation", "rehab", "assisted", "living",
    "senior", "seniors", "services", "service", "facility", "residence",
    "residential", "community", "communities", "skilled", "agency",
    "palliative", "manor", "village", "house", "memory", "at", "llc.",
}


def name_tokens(name):
    s = re.sub(r"[^a-z0-9 ]+", " ", str(name or "").lower())
    return {t for t in s.split() if t not in NAME_STOP and len(t) > 1}


def names_compatible(a, b):
    ta, tb = name_tokens(a), name_tokens(b)
    if not ta or not tb:
        # one name is made only of generic words; fall back to exact compare
        return re.sub(r"\W+", "", str(a).lower()) == re.sub(r"\W+", "", str(b).lower())
    inter = len(ta & tb)
    if inter == 0:
        return False
    return inter / min(len(ta), len(tb)) >= 0.5


# -------------------------------------------------------------------- slugs

def slugify(text):
    s = str(text or "").lower()
    s = s.replace("&", " and ").replace("'", "").replace("\u2019", "")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    s = re.sub(r"-{2,}", "-", s)
    return s[:90].rstrip("-") or "listing"


# ------------------------------------------------------------------- helpers

def empty(v):
    return v is None or v == "" or v == []


def source_key(path):
    return os.path.splitext(os.path.basename(path))[0]


def load_all():
    files = sorted(glob.glob(os.path.join(IN_DIR, "*.json")))
    if not files:
        sys.exit("no normalized files in " + IN_DIR)
    order = {k: i for i, k in enumerate(SOURCE_ORDER)}
    files.sort(key=lambda p: (order.get(source_key(p), 99), source_key(p)))
    records, per_source_in = [], OrderedDict()
    for path in files:
        key = source_key(path)
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
        if isinstance(data, dict):
            data = data.get("listings") or data.get("records") or []
        per_source_in[key] = len(data)
        for r in data:
            r = dict(r)
            r["_src"] = key
            r["_src_name"] = r.get("source")
            records.append(r)
    return records, per_source_in


def valid(r):
    for f in ("name", "address", "city", "state"):
        if empty(r.get(f)) or not str(r.get(f)).strip():
            return False
    z = str(r.get("zip") or "").strip()
    m = re.match(r"^(\d{5})(?:-?\d{4})?$", z)
    if not m:
        return False
    r["zip"] = m.group(1)
    r["state"] = str(r["state"]).strip().upper()
    return True


def merge_group(group):
    """group: list of records (already in source-priority order)."""
    base = group[0]
    out = OrderedDict()
    out["id"] = base["id"]
    out["slug"] = None
    out["name"] = base["name"]
    # care types: ordered union
    cts = []
    for r in group:
        for c in r.get("care_types") or []:
            if c not in cts:
                cts.append(c)
    out["care_types"] = cts
    # license fields: from the earliest record that has a license number
    lic = next((r for r in group if not empty(r.get("license_number"))), base)
    for f in LICENSE_FIELDS:
        out[f] = lic.get(f)
    for f in ("address", "city", "state", "zip"):
        out[f] = base.get(f)
    for f in FILL_FIELDS:
        out[f] = next((r.get(f) for r in group if not empty(r.get(f))), None)
    # lat/lng must come from the same record
    geo = next((r for r in group if not empty(r.get("lat")) and not empty(r.get("lng"))), None)
    out["lat"] = geo.get("lat") if geo else None
    out["lng"] = geo.get("lng") if geo else None
    # CMS fields
    cms = [r for r in group if r["_src"] in CMS_SOURCES]
    out["cms_rating"] = next((r.get("cms_rating") for r in cms if not empty(r.get("cms_rating"))), None)
    out["cms_ids"] = [r.get("license_number") for r in cms] if cms else []
    srcs = []
    for r in group:
        if r["_src"] not in srcs:
            srcs.append(r["_src"])
    out["source"] = srcs
    out["source_names"] = list(OrderedDict.fromkeys(r.get("_src_name") or r["_src"] for r in group))
    out["source_urls"] = list(OrderedDict.fromkeys(r.get("source_url") for r in group if r.get("source_url")))
    out["source_url"] = base.get("source_url")
    out["merged_ids"] = [r["id"] for r in group]
    out["retrieved_at"] = max((r.get("retrieved_at") or "") for r in group) or None
    return out


def main():
    records, per_source_in = load_all()
    total_in = len(records)

    kept, dropped = [], Counter()
    for r in records:
        if valid(r):
            kept.append(r)
        else:
            dropped[r["_src"]] += 1

    # group by normalized address + zip
    by_addr = defaultdict(list)
    for r in kept:
        key = (norm_address(r.get("address")), r["zip"])
        by_addr[key].append(r)

    merged, collisions = [], 0
    for key, recs in by_addr.items():
        if not key[0]:
            merged.extend([[r] for r in recs])
            continue
        # cluster by name compatibility (greedy, against any member of the cluster)
        clusters = []
        for r in recs:
            for c in clusters:
                if any(names_compatible(r["name"], m["name"]) for m in c):
                    c.append(r)
                    break
            else:
                clusters.append([r])
        if len(clusters) > 1:
            collisions += 1
        merged.extend(clusters)

    order = {k: i for i, k in enumerate(SOURCE_ORDER)}
    out = []
    multi_source = 0
    records_folded = 0
    same_source_folded = 0
    for grp in merged:
        grp.sort(key=lambda r: order.get(r["_src"], 99))
        rec = merge_group(grp)
        if len(grp) > 1:
            records_folded += len(grp) - 1
            if len(rec["source"]) > 1:
                multi_source += 1
            else:
                same_source_folded += len(grp) - 1
        out.append(rec)

    # slugs (unique)
    out.sort(key=lambda r: (r["state"], r["city"].lower(), r["name"].lower(), r["id"]))
    used = set()
    for r in out:
        base = slugify("%s %s %s" % (r["name"], r["city"], r["state"]))
        slug, i = base, 1
        while slug in used:
            i += 1
            slug = "%s-%d" % (base, i)
        used.add(slug)
        r["slug"] = slug
    slugs = [r["slug"] for r in out]
    assert len(slugs) == len(set(slugs)), "slug collision"

    n = len(out)

    def pct(c):
        return round(100.0 * c / n, 1) if n else 0.0

    has_geo = sum(1 for r in out if r["lat"] is not None and r["lng"] is not None)
    has_phone = sum(1 for r in out if not empty(r["phone"]))
    has_web = sum(1 for r in out if not empty(r["website"]))
    has_rating = sum(1 for r in out if r["cms_rating"] is not None)
    has_cap = sum(1 for r in out if r["capacity"] is not None)

    stats = OrderedDict()
    stats["generated_from"] = sorted(per_source_in.keys())
    stats["total"] = n
    stats["input_records"] = total_in
    stats["input_by_source"] = per_source_in
    stats["dropped_invalid"] = sum(dropped.values())
    stats["dropped_by_source"] = dict(dropped)
    stats["duplicates_merged"] = records_folded
    stats["multi_source_records"] = multi_source
    stats["same_source_duplicates_merged"] = same_source_folded
    stats["address_collisions_kept_separate"] = collisions
    stats["by_state"] = OrderedDict(sorted(Counter(r["state"] for r in out).items()))
    stats["by_care_type"] = OrderedDict(Counter(c for r in out for c in r["care_types"]).most_common())
    stats["by_source"] = OrderedDict(Counter(s for r in out for s in r["source"]).most_common())
    stats["coverage"] = OrderedDict([
        ("lat_lng", {"count": has_geo, "pct": pct(has_geo)}),
        ("phone", {"count": has_phone, "pct": pct(has_phone)}),
        ("website", {"count": has_web, "pct": pct(has_web)}),
        ("cms_rating", {"count": has_rating, "pct": pct(has_rating)}),
        ("capacity", {"count": has_cap, "pct": pct(has_cap)}),
    ])
    stats["with_lat_lng"] = has_geo
    stats["with_phone"] = has_phone
    stats["with_website"] = has_web

    with open(OUT_LISTINGS, "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, separators=(",", ":"))
    with open(OUT_STATS, "w", encoding="utf-8") as fh:
        json.dump(stats, fh, ensure_ascii=False, indent=2)

    print(json.dumps({k: stats[k] for k in (
        "total", "input_records", "dropped_invalid", "duplicates_merged",
        "multi_source_records", "same_source_duplicates_merged",
        "address_collisions_kept_separate", "by_care_type", "by_source", "coverage")}, indent=2))


if __name__ == "__main__":
    main()
