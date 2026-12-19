#!/usr/bin/env python3
"""Normalize CMS "Hospice - General Information" (dataset yc9t-dgbk) to listing JSON.

Usage (re-runnable):
    python3 -I scripts/listings/cms-hospice.py [--download]

--download fetches the current CSV URL from the CMS Provider Data metastore API
into data/listings/raw/cms-hospice/ before converting. Otherwise the newest CSV
already present in that folder is used.
"""
import csv
import glob
import json
import os
import re
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
RAW_DIR = os.path.join(ROOT, "data", "listings", "raw", "cms-hospice")
OUT = os.path.join(ROOT, "data", "listings", "normalized", "cms-hospice.json")
SOURCE = "cms-hospice"
DATASET_ID = "yc9t-dgbk"
LANDING = "https://data.cms.gov/provider-data/dataset/yc9t-dgbk"
METASTORE = f"https://data.cms.gov/provider-data/api/1/metastore/schemas/dataset/items/{DATASET_ID}"
RETRIEVED_AT = "2026-12-18"

SMALL = {"of", "and", "the", "in", "at", "for", "a", "an", "on", "to", "by", "de", "la"}
KEEP_UPPER = {"LLC", "LP", "LLP", "PC", "PA", "USA", "II", "III", "IV", "VNA", "VNS",
              "HCA", "NW", "NE", "SW", "SE", "N", "S", "E", "W", "PO", "DBA", "MD", "UAB",
              "YMCA", "AIDS", "HIV", "ALS", "RN", "LTD"}


def titlecase(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s or s != s.upper():
        return s
    words = s.split(" ")
    out = []
    for i, w in enumerate(words):
        core = re.sub(r"[^A-Za-z]", "", w)
        if core in KEEP_UPPER:
            out.append(w)
            continue
        lw = w.lower()
        if i > 0 and lw in SMALL:
            out.append(lw)
            continue
        # capitalize after hyphens, slashes, apostrophe-prefixed names like O'Brien, and Mc
        t = re.sub(r"(^|[-/(&\.])([a-z])", lambda m: m.group(1) + m.group(2).upper(), lw)
        t = re.sub(r"^([a-z])", lambda m: m.group(1).upper(), t)
        t = re.sub(r"^(O')([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
        t = re.sub(r"^(Mc)([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
        t = re.sub(r"'S\b", "'s", t)
        out.append(t)
    return " ".join(out)


def download():
    os.makedirs(RAW_DIR, exist_ok=True)
    meta = json.loads(subprocess.check_output(["curl", "-sfL", METASTORE]))
    url = meta["distribution"][0]["downloadURL"]
    dest = os.path.join(RAW_DIR, url.rsplit("/", 1)[-1])
    subprocess.check_call(["curl", "-sfL", "-o", dest, url])
    with open(os.path.join(RAW_DIR, "metastore.json"), "w") as f:
        json.dump(meta, f, indent=2)
    return dest


def clean(v):
    v = (v or "").strip()
    return None if v in ("", "-", "N/A", "NA") else v


def main():
    if "--download" in sys.argv:
        path = download()
    else:
        files = sorted(glob.glob(os.path.join(RAW_DIR, "*.csv")), key=os.path.getmtime)
        if not files:
            path = download()
        else:
            path = files[-1]

    records, seen = [], set()
    skipped = {"no_name": 0, "no_address": 0, "bad_zip": 0, "dupe": 0}
    with open(path, newline="", encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            ccn = clean(row.get("CMS Certification Number (CCN)"))
            name = clean(row.get("Facility Name"))
            a1 = clean(row.get("Address Line 1"))
            a2 = clean(row.get("Address Line 2"))
            zip_raw = re.sub(r"\D", "", row.get("ZIP Code") or "")
            if not name:
                skipped["no_name"] += 1
                continue
            if not a1:
                skipped["no_address"] += 1
                continue
            if len(zip_raw) in (3, 4):  # leading zeros lost
                zip_raw = zip_raw.zfill(5)
            zip5 = zip_raw[:5]
            if len(zip5) != 5:
                skipped["bad_zip"] += 1
                continue
            if ccn in seen:
                skipped["dupe"] += 1
                continue
            seen.add(ccn)
            address = titlecase(a1) + (", " + titlecase(a2) if a2 else "")
            phone = clean(row.get("Telephone Number"))
            state = (row.get("State") or "").strip().upper()
            records.append({
                "id": f"{SOURCE}-{ccn}",
                "name": titlecase(name),
                "care_types": ["Hospice care"],
                "license_number": ccn,
                "license_state": state,
                # Care Compare only publishes Medicare-certified, active hospices.
                "license_status": "Medicare certified",
                "address": address,
                "city": titlecase(clean(row.get("City/Town")) or ""),
                "state": state,
                "zip": zip5,
                "lat": None,
                "lng": None,
                "phone": phone,
                "website": None,
                "capacity": None,
                "cms_rating": None,
                "source": SOURCE,
                "source_url": LANDING,
                "retrieved_at": RETRIEVED_AT,
            })

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(records, f, indent=1, ensure_ascii=False)
    print(f"input={os.path.basename(path)} written={len(records)} skipped={skipped} -> {OUT}")


if __name__ == "__main__":
    main()
