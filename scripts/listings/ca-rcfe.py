#!/usr/bin/env python3
"""California RCFE (Residential Care Facilities for the Elderly) -> normalized listings.

Sources (California Dept. of Social Services, Community Care Licensing Division, via CHHS Open Data):
  1. CCL facilities GIS layer (current, has lat/lng, coded status):
     https://gis.data.chhs.ca.gov/datasets/db31b0884a074cff9260facb3f2ade45_0
     CSV: https://gis.data.chhs.ca.gov/api/download/v1/items/db31b0884a074cff9260facb3f2ade45/csv?layers=0
  2. CCL facilities tabular RCFE file (text status/type, full names; snapshot 2025-05-25):
     https://data.chhs.ca.gov/dataset/ccl-facilities
     https://data.chhs.ca.gov/dataset/46ffcbdf-4874-4cc1-92c2-fb715e3ad014/resource/744d1583-f9eb-45b6-b0f8-b9a9dab936a6/download/tmpacjmwy9v.csv

The GIS layer is the newer of the two and is used as the roster of current facilities.
Only STATUS == 3 (the code that corresponds to "LICENSED" in the tabular file) is kept;
other codes (4/5/6) are undocumented and dropped to be safe.

Usage:
  python3 scripts/listings/ca-rcfe.py            # download (if missing) + normalize
  python3 scripts/listings/ca-rcfe.py --refresh  # force re-download
"""
import csv
import json
import os
import re
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW = os.path.join(ROOT, "data", "listings", "raw", "ca-rcfe")
OUT = os.path.join(ROOT, "data", "listings", "normalized", "ca-rcfe.json")

GIS_URL = "https://gis.data.chhs.ca.gov/api/download/v1/items/db31b0884a074cff9260facb3f2ade45/csv?layers=0"
TAB_URL = ("https://data.chhs.ca.gov/dataset/46ffcbdf-4874-4cc1-92c2-fb715e3ad014/resource/"
           "744d1583-f9eb-45b6-b0f8-b9a9dab936a6/download/tmpacjmwy9v.csv")
SOURCE_URL = "https://gis.data.chhs.ca.gov/datasets/db31b0884a074cff9260facb3f2ade45_0"
GIS_FILE = os.path.join(RAW, "ccl_facilities_gis.csv")
TAB_FILE = os.path.join(RAW, "rcfe.csv")
RETRIEVED_AT = "2026-12-18"

UPPER_WORDS = {"LLC", "INC", "LP", "LLP", "RCFE", "CCRC", "II", "III", "IV", "VI", "VII", "VIII",
               "IX", "XI", "USA", "PO", "NE", "NW", "SE", "SW", "ARF", "DBA", "MD", "RN", "LVN", "YMCA"}
LOWER_WORDS = {"of", "the", "and", "at", "in", "on", "for", "by", "de", "del", "la", "las", "los", "a"}
MEMORY_RE = re.compile(r"\b(MEMORY|DEMENTIA|ALZHEIMER'?S?)\b", re.I)


def download(url, path, refresh):
    if os.path.exists(path) and not refresh:
        return
    os.makedirs(RAW, exist_ok=True)
    subprocess.run(["curl", "-sSfL", "-A", "listings-research/1.0", "-o", path, url], check=True)


def smart_title(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s:
        return s
    if s != s.upper():  # already mixed case
        return s
    out = []
    for i, w in enumerate(s.split(" ")):
        core = re.sub(r"[^A-Za-z]", "", w).upper()
        if core in UPPER_WORDS:
            out.append(w.upper())
        elif i > 0 and w.lower() in LOWER_WORDS:
            out.append(w.lower())
        elif re.fullmatch(r"\d+(ST|ND|RD|TH)", w):
            out.append(w.lower())
        else:
            t = w.lower()
            # capitalize after start, hyphen, slash, paren, apostrophe-prefix (O'Brien), Mc
            t = re.sub(r"(^|[-/(&.])([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
            t = re.sub(r"^([a-z])'([a-z])", lambda m: m.group(1).upper() + "'" + m.group(2).upper(), t)
            t = re.sub(r"^Mc([a-z])", lambda m: "Mc" + m.group(1).upper(), t)
            out.append(t)
    res = " ".join(out)
    if res:
        res = res[0].upper() + res[1:]
    return res


def fmt_phone(p):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d.startswith("1"):
        d = d[1:]
    if len(d) != 10 or d == "0" * 10:
        return None
    return f"({d[:3]}) {d[3:6]}-{d[6:]}"


def to_float(v):
    try:
        f = float(v)
        return round(f, 6) if f != 0 else None
    except (TypeError, ValueError):
        return None


def to_int(v):
    try:
        i = int(float(v))
        return i if i > 0 else None
    except (TypeError, ValueError):
        return None


def main():
    refresh = "--refresh" in sys.argv
    download(GIS_URL, GIS_FILE, refresh)
    download(TAB_URL, TAB_FILE, refresh)

    tab = {}
    with open(TAB_FILE, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            tab[r["facility_number"].strip().lstrip("0")] = r

    records, seen = [], set()
    with open(GIS_FILE, encoding="utf-8-sig", newline="") as f:
        for g in csv.DictReader(f):
            if "ELDER" not in g["FAC_TYPE_DESC"].upper():
                continue
            if g["STATUS"].strip() != "3":
                continue
            num = g["FAC_NBR"].strip()
            key = num.lstrip("0")
            if not key or key in seen:
                continue
            t = tab.get(key, {})
            if t.get("facility_status", "").upper() == "CLOSED":
                continue
            name_raw = (t.get("facility_name") or g["NAME"]).strip()
            addr = g["RES_STREET_ADDR"].strip() or t.get("facility_address", "").strip()
            city = g["RES_CITY"].strip() or t.get("facility_city", "").strip()
            zip5 = re.sub(r"\D", "", g["RES_ZIP_CODE"] or t.get("facility_zip", ""))[:5]
            if not name_raw or not addr or not city or len(zip5) != 5:
                continue
            state = (g["RES_STATE"].strip() or "CA").upper()
            if state != "CA":
                continue

            care = ["Assisted living"]
            is_ccrc = g["TYPE"].strip() == "741" or "CONTINUING CARE" in t.get("facility_type", "").upper()
            if MEMORY_RE.search(name_raw):
                care.append("Memory care")
            if is_ccrc:
                care.append("Continuing care (CCRC)")

            seen.add(key)
            records.append({
                "id": f"ca-rcfe-{num}",
                "name": smart_title(name_raw),
                "care_types": care,
                "license_number": num,
                "license_state": "CA",
                "license_status": "Licensed",
                "address": smart_title(addr),
                "city": smart_title(city),
                "state": "CA",
                "zip": zip5,
                "lat": to_float(g["FAC_LATITUDE"]),
                "lng": to_float(g["FAC_LONGITUDE"]),
                "phone": fmt_phone(g["FAC_PHONE_NBR"]) or fmt_phone(t.get("facility_telephone_number")),
                "website": None,
                "capacity": to_int(g["CAPACITY"]) or to_int(t.get("facility_capacity")),
                "cms_rating": None,
                "source": "California Department of Social Services, Community Care Licensing Division (RCFE)",
                "source_url": SOURCE_URL,
                "retrieved_at": RETRIEVED_AT,
            })

    records.sort(key=lambda r: (r["city"], r["name"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(records, f, indent=1, ensure_ascii=False)
    print(f"wrote {len(records)} records -> {OUT}")


if __name__ == "__main__":
    main()
