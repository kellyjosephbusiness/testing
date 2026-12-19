#!/usr/bin/env python3
"""Normalize the CMS Provider Data Catalog "Home Health Care Agencies" dataset (6jpm-sxkc).

Source landing page: https://data.cms.gov/provider-data/dataset/6jpm-sxkc
Usage:
    python3 -I scripts/listings/cms-home-health.py [--download]

--download re-fetches the current CSV via the documented metastore API
(https://data.cms.gov/provider-data/api/1/metastore/schemas/dataset/items/6jpm-sxkc).
Without it, the newest CSV already in data/listings/raw/cms-home-health/ is used.
"""
import csv
import glob
import json
import os
import re
import sys
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
RAW_DIR = os.path.join(ROOT, "data", "listings", "raw", "cms-home-health")
OUT = os.path.join(ROOT, "data", "listings", "normalized", "cms-home-health.json")
SOURCE = "cms-home-health"
DATASET_ID = "6jpm-sxkc"
LANDING = "https://data.cms.gov/provider-data/dataset/6jpm-sxkc"
META = "https://data.cms.gov/provider-data/api/1/metastore/schemas/dataset/items/" + DATASET_ID
RETRIEVED_AT = "2026-12-18"

# Tokens that should stay upper case after title-casing.
KEEP_UPPER = {
    "HHA", "LLC", "LLP", "PC", "PLLC", "LP", "USA", "US", "II", "III", "IV", "VI", "VII",
    "VIII", "IX", "XI", "NE", "NW", "SE", "SW", "N", "S", "E", "W", "PO", "RN", "LPN", "CNA",
    "HCS", "VNA", "VNS", "AHC", "ABC", "DBA", "MD", "DC", "PA", "HC", "HH", "HHC", "HHS", "UNC",
    "UAB", "UCSF", "UCLA", "YMCA", "CHI", "CHRISTUS", "SSM", "BJC", "OSF", "LHC", "PRN", "NY",
    "NYC", "FM", "RR", "HWY", "1ST", "2ND", "3RD",
}
KEEP_UPPER.discard("CHRISTUS")
KEEP_UPPER.discard("HWY")
SMALL = {"of", "and", "the", "at", "in", "for", "on", "a", "an", "de", "la", "del", "to", "by"}


def smart_title(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s:
        return s
    if s != s.upper():  # already mixed case
        return s
    words = s.split(" ")
    out = []
    for i, w in enumerate(words):
        core = re.sub(r"[^A-Za-z0-9]", "", w)
        if core.upper() in KEEP_UPPER and not (core.upper() in {"N", "S", "E", "W", "A"} and len(words) == 1):
            out.append(w.upper())
            continue
        if re.fullmatch(r"\d+(ST|ND|RD|TH)", core):
            out.append(w.lower())
            continue
        t = w.lower()
        if i > 0 and t in SMALL:
            out.append(t)
            continue
        # capitalize each alpha run after separators like - / ( ' .
        t = re.sub(r"(^|[\-/(.&])([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
        # Mc / O' prefixes
        t = re.sub(r"^(mc)([a-z])", lambda m: "Mc" + m.group(2).upper(), t, flags=re.I)
        t = re.sub(r"^o'([a-z])", lambda m: "O'" + m.group(1).upper(), t, flags=re.I)
        # possessive 's stays lower
        t = re.sub(r"'S\b", "'s", t)
        out.append(t)
    return " ".join(out)


def fmt_phone(p):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d.startswith("1"):
        d = d[1:]
    if len(d) != 10:
        return None
    return "(%s) %s-%s" % (d[:3], d[3:6], d[6:])


def fmt_zip(z):
    d = re.sub(r"\D", "", z or "")
    if not d:
        return None
    if len(d) in (3, 4):
        d = d.zfill(5)
    return d[:5] if len(d) >= 5 else None


def rating(v):
    try:
        x = float(v)
    except (TypeError, ValueError):
        return None
    return x if 1 <= x <= 5 else None


def download():
    with urllib.request.urlopen(urllib.request.Request(META, headers={"User-Agent": "curl/8.7.1"}), timeout=60) as r:
        meta = json.load(r)
    url = next(d["downloadURL"] for d in meta["distribution"] if d.get("mediaType") == "text/csv")
    dest = os.path.join(RAW_DIR, os.path.basename(url))
    os.makedirs(RAW_DIR, exist_ok=True)
    urllib.request.urlretrieve(url, dest)
    return dest, url


def main():
    os.makedirs(RAW_DIR, exist_ok=True)
    src_url = LANDING
    if "--download" in sys.argv:
        path, src_url = download()
    else:
        files = sorted(glob.glob(os.path.join(RAW_DIR, "*.csv")), key=os.path.getmtime)
        if not files:
            path, src_url = download()
        else:
            path = files[-1]

    records, seen, dropped = [], set(), 0
    with open(path, encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            ccn = (row.get("CMS Certification Number (CCN)") or "").strip()
            name = smart_title(row.get("Provider Name"))
            addr = smart_title(row.get("Address"))
            city = smart_title(row.get("City/Town"))
            state = (row.get("State") or "").strip().upper()
            zp = fmt_zip(row.get("ZIP Code"))
            if not (ccn and name and addr and city and len(state) == 2 and zp) or ccn in seen:
                dropped += 1
                continue
            seen.add(ccn)
            records.append({
                "id": "%s-%s" % (SOURCE, ccn),
                "name": name,
                "care_types": ["In-home care"],
                "license_number": ccn,
                "license_state": state,
                # Dataset lists only agencies currently registered (certified) with Medicare.
                "license_status": "Medicare-certified",
                "address": addr,
                "city": city,
                "state": state,
                "zip": zp,
                "lat": None,
                "lng": None,
                "phone": fmt_phone(row.get("Telephone Number")),
                "website": None,
                "capacity": None,
                "cms_rating": rating(row.get("Quality of patient care star rating")),
                "source": SOURCE,
                "source_url": LANDING,
                "retrieved_at": RETRIEVED_AT,
            })

    records.sort(key=lambda r: (r["state"], r["city"], r["name"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=1)
    print("read %s -> wrote %d records (%d dropped) to %s" % (os.path.basename(path), len(records), dropped, OUT))


if __name__ == "__main__":
    main()
