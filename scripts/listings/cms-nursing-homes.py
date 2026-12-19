#!/usr/bin/env python3
"""Normalize CMS Nursing Home "Provider Information" (dataset 4pq5-n9py).

Usage:
  python3 scripts/listings/cms-nursing-homes.py            # download latest CSV, then normalize
  python3 -I scripts/listings/cms-nursing-homes.py --no-download   # normalize the existing raw file

Source: https://data.cms.gov/provider-data/dataset/4pq5-n9py
The dataset only contains currently active, Medicare/Medicaid-certified nursing homes.
"""
import csv
import glob
import json
import os
import re
import sys
import urllib.request

SOURCE = "cms-nursing-homes"
DATASET_ID = "4pq5-n9py"
LANDING = f"https://data.cms.gov/provider-data/dataset/{DATASET_ID}"
META_URL = (f"https://data.cms.gov/provider-data/api/1/metastore/schemas/dataset/items/"
            f"{DATASET_ID}?show-reference-ids=false")
RETRIEVED_AT = "2026-12-18"

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
RAW_DIR = os.path.join(ROOT, "data", "listings", "raw", SOURCE)
OUT = os.path.join(ROOT, "data", "listings", "normalized", f"{SOURCE}.json")

# Tokens kept upper-case when title-casing ALL CAPS names.
UPPER = {"LLC", "LP", "LLP", "INC", "PC", "PLLC", "II", "III", "IV", "VI", "VII", "VIII", "IX", "XI",
         "NW", "NE", "SW", "SE", "USA", "US", "VA", "HCR", "SNF", "ALF", "CCRC", "RN", "DBA",
         "YMCA", "AHEPA", "MHC", "LTC", "TLC", "PACE", "CNA"}
LOWER = {"of", "and", "the", "at", "on", "in", "for", "by", "to", "a", "an", "de", "la", "del"}


def smart_title(s):
    s = (s or "").strip()
    if not s:
        return s
    if s != s.upper():  # already mixed case
        return s
    words = re.split(r"(\s+)", s.lower())
    out = []
    idx = 0
    n_words = sum(1 for w in words if w and not w.isspace())
    prev = ""
    for w in words:
        if w.isspace() or w == "":
            out.append(w)
            continue
        core = re.sub(r"[^A-Za-z0-9]", "", w).upper()
        if core in UPPER:
            out.append(w.upper())
        elif 0 < idx < n_words - 1 and w in LOWER and not prev.endswith((",", "-", "(")):
            out.append(w)
        elif re.fullmatch(r"\d+(st|nd|rd|th)", w):
            out.append(w)
        else:
            # capitalize after hyphens, slashes, apostrophes-prefixed (O'Neil, Mc)
            t = re.sub(r"(^|[-/(.&])([a-z])", lambda m: m.group(1) + m.group(2).upper(), w)
            t = re.sub(r"^(o')([a-z])", lambda m: "O'" + m.group(2).upper(), t)
            t = re.sub(r"^(mc)([a-z])", lambda m: "Mc" + m.group(2).upper(), t)
            out.append(t)
        idx += 1
        prev = w
    return "".join(out)


def fmt_phone(p):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d.startswith("1"):
        d = d[1:]
    if len(d) != 10:
        return None
    return f"({d[:3]}) {d[3:6]}-{d[6:]}"


def to_int(v):
    try:
        return int(float(v))
    except (TypeError, ValueError):
        return None


def to_float(v):
    try:
        f = float(v)
        return f
    except (TypeError, ValueError):
        return None


def download():
    with urllib.request.urlopen(urllib.request.Request(META_URL, headers={"User-Agent": "curl/8.7.1"}),
                                timeout=60) as r:
        meta = json.load(r)
    url = meta["distribution"][0]["data"]["downloadURL"]
    dest = os.path.join(RAW_DIR, os.path.basename(url))
    if not os.path.exists(dest):
        os.makedirs(RAW_DIR, exist_ok=True)
        urllib.request.urlretrieve(url, dest)
    return dest, url


def latest_raw():
    files = sorted(glob.glob(os.path.join(RAW_DIR, "NH_ProviderInfo_*.csv")), key=os.path.getmtime)
    if not files:
        sys.exit(f"No raw CSV in {RAW_DIR}; run without --no-download")
    return files[-1]


def main():
    if "--no-download" in sys.argv:
        path = latest_raw()
    else:
        path, _ = download()

    records, dropped = [], 0
    with open(path, encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            ccn = (row.get("CMS Certification Number (CCN)") or "").strip()
            name = smart_title(row.get("Provider Name"))
            addr = smart_title(row.get("Provider Address"))
            city = smart_title(row.get("City/Town"))
            state = (row.get("State") or "").strip().upper()
            zipc = re.sub(r"\D", "", row.get("ZIP Code") or "")[:5].zfill(5) if row.get("ZIP Code") else ""
            if not (ccn and name and addr and city and len(state) == 2 and len(zipc) == 5):
                dropped += 1
                continue
            rating = to_int(row.get("Overall Rating"))
            if rating is not None and not 1 <= rating <= 5:
                rating = None
            care = ["Skilled nursing"]
            if (row.get("Continuing Care Retirement Community") or "").strip().upper() == "Y":
                care.append("Continuing care (CCRC)")
            records.append({
                "id": f"{SOURCE}-{ccn}",
                "name": name,
                "care_types": care,
                "license_number": ccn,  # CMS Certification Number
                "license_state": state,
                "license_status": "Active (Medicare/Medicaid certified)",
                "address": addr,
                "city": city,
                "state": state,
                "zip": zipc,
                "lat": to_float(row.get("Latitude")),
                "lng": to_float(row.get("Longitude")),
                "phone": fmt_phone(row.get("Telephone Number")),
                "website": None,
                "capacity": to_int(row.get("Number of Certified Beds")),
                "cms_rating": rating,
                "source": SOURCE,
                "source_url": f"https://www.medicare.gov/care-compare/details/nursing-home/{ccn}",
                "retrieved_at": RETRIEVED_AT,
            })

    records.sort(key=lambda r: (r["state"], r["city"], r["name"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=1)
    print(f"raw={os.path.basename(path)} written={len(records)} dropped={dropped} -> {OUT}")


if __name__ == "__main__":
    main()
