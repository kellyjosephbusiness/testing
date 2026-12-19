#!/usr/bin/env python3
"""Texas HHSC licensed Assisted Living Facilities -> normalized JSON.

Source: Texas HHS "Directory of all ALFs (Excel)", linked from
https://www.hhs.texas.gov/providers/long-term-care-providers/assisted-living-facilities-alf
  directory: https://apps.hhs.texas.gov/providers/directories/al.xlsx
  closures:  https://apps.hhs.texas.gov/providers/directories/Closures/alf_closures.xlsx

Usage:
  python3 scripts/listings/tx-alf.py            # download (if missing) + convert
  python3 scripts/listings/tx-alf.py --refresh  # force re-download
Pure stdlib (zipfile + ElementTree xlsx reader); no openpyxl needed.
"""
import datetime as dt
import json
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile

SOURCE = "tx-alf"
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW = os.path.join(ROOT, "data", "listings", "raw", SOURCE)
OUT = os.path.join(ROOT, "data", "listings", "normalized", SOURCE + ".json")
DIR_URL = "https://apps.hhs.texas.gov/providers/directories/al.xlsx"
CLOSE_URL = "https://apps.hhs.texas.gov/providers/directories/Closures/alf_closures.xlsx"
LANDING = "https://www.hhs.texas.gov/providers/long-term-care-providers/assisted-living-facilities-alf"
RETRIEVED_AT = "2026-12-18"
TODAY = dt.date(2026, 12, 18)

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"


def download(url, path, refresh):
    if os.path.exists(path) and not refresh:
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    subprocess.run(["curl", "-sSfL", "-A", "Mozilla/5.0 (listings-research)", "-o", path, url], check=True)


def col_index(ref):
    letters = re.match(r"[A-Z]+", ref).group(0)
    n = 0
    for ch in letters:
        n = n * 26 + (ord(ch) - 64)
    return n - 1


def read_xlsx(path):
    z = zipfile.ZipFile(path)
    ss = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(NS + "si"):
            ss.append("".join(t.text or "" for t in si.iter(NS + "t")))
    root = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
    rows = []
    for r in root.iter(NS + "row"):
        vals = {}
        for c in r.findall(NS + "c"):
            t = c.get("t")
            v = c.find(NS + "v")
            if t == "s" and v is not None:
                val = ss[int(v.text)]
            elif t == "inlineStr":
                val = "".join(x.text or "" for x in c.iter(NS + "t"))
            else:
                val = v.text if v is not None else ""
            vals[col_index(c.get("r"))] = (val or "").strip()
        if vals:
            rows.append([vals.get(i, "") for i in range(max(vals) + 1)])
    return rows


def to_dicts(rows, header_key):
    for i, r in enumerate(rows):
        if header_key in r:
            hdr = [re.sub(r"\s+", " ", h).strip() for h in r]
            out = []
            for row in rows[i + 1:]:
                d = {hdr[j]: (row[j] if j < len(row) else "") for j in range(len(hdr))}
                out.append(d)
            return out
    raise SystemExit("header row not found: " + header_key)


def excel_date(v):
    try:
        return dt.date(1899, 12, 30) + dt.timedelta(days=int(float(v)))
    except (TypeError, ValueError):
        return None


SMALL = {"of", "and", "the", "at", "in", "on", "for", "by", "to", "de", "la", "del"}
UPPER = {"llc", "lp", "llp", "pllc", "inc", "ii", "iii", "iv", "vi", "vii", "viii", "ix", "alf", "usa",
         "tx", "ne", "nw", "se", "sw", "fm", "us", "hwy", "dba", "pc"}


def smart_title(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s:
        return s
    if s != s.upper():  # already mixed case, keep
        return s
    words = s.split(" ")
    res = []
    for idx, w in enumerate(words):
        core = re.sub(r"[^A-Za-z]", "", w).lower()
        if core in UPPER and core not in ("a",):
            res.append(w.upper())
        elif idx > 0 and core in SMALL and w.isalpha():
            res.append(w.lower())
        else:
            t = w.lower()
            t = re.sub(r"(^|[\-/(&.])([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
            t = re.sub(r"^([a-z])", lambda m: m.group(1).upper(), t)
            t = re.sub(r"\b(Mc)([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
            t = re.sub(r"'S\b", "'s", t)
            t = re.sub(r"(\d)(St|Nd|Rd|Th)\b", lambda m: m.group(1) + m.group(2).lower(), t)
            res.append(t)
    return " ".join(res)


def norm_phone(p):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d.startswith("1"):
        d = d[1:]
    if len(d) != 10:
        return None
    return "(%s) %s-%s" % (d[:3], d[3:6], d[6:])


def to_int(v):
    try:
        return int(float(v))
    except (TypeError, ValueError):
        return None


def main():
    refresh = "--refresh" in sys.argv
    dir_path = os.path.join(RAW, "al.xlsx")
    close_path = os.path.join(RAW, "alf_closures.xlsx")
    download(DIR_URL, dir_path, refresh)
    download(CLOSE_URL, close_path, refresh)

    recs = to_dicts(read_xlsx(dir_path), "Facility Name")
    closures = {}
    if os.path.exists(close_path):
        for c in to_dicts(read_xlsx(close_path), "Facility ID"):
            fid = c.get("Facility ID", "")
            d = excel_date(c.get("Date of Closure"))
            if fid and d:
                closures[fid] = max(d, closures.get(fid, d))

    out, seen = [], set()
    drop = {"no_name_addr": 0, "not_licensed": 0, "expired": 0, "closed": 0, "bad_zip": 0, "dup": 0}
    for r in recs:
        name = r.get("Facility Name", "")
        addr = r.get("Physical Address", "")
        if not name or not addr:
            drop["no_name_addr"] += 1
            continue
        if r.get("Facility Licensed", "").upper() not in ("YES", "Y"):
            drop["not_licensed"] += 1
            continue
        exp = excel_date(r.get("License Expiration Date"))
        eff = excel_date(r.get("License Effective Date"))
        if exp and exp < TODAY:
            drop["expired"] += 1
            continue
        fid = r.get("Facility ID", "")
        cd = closures.get(fid)
        if cd and (eff is None or cd >= eff):
            drop["closed"] += 1
            continue
        z = re.match(r"(\d{5})", r.get("Physical Address Zipcode", ""))
        if not z:
            drop["bad_zip"] += 1
            continue
        lic = r.get("License No", "") or None
        rid = "%s-%s" % (SOURCE, lic or fid)
        if rid in seen:
            drop["dup"] += 1
            continue
        seen.add(rid)

        lat = lng = None
        m = re.match(r"\s*(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)", r.get("Geo Location", ""))
        if m:
            lat, lng = float(m.group(1)), float(m.group(2))
            if not (25 <= lat <= 37 and -107 <= lng <= -93):  # outside Texas bbox
                lat = lng = None

        care = ["Assisted living"]
        alz_cap = to_int(r.get("Alzheimer Capacity")) or 0
        if r.get("Alzheimer Certificate No") or alz_cap > 0:
            care.append("Memory care")

        out.append({
            "id": rid,
            "name": smart_title(name),
            "care_types": care,
            "license_number": lic,
            "license_state": "TX",
            "license_status": "Active",
            "address": smart_title(addr),
            "city": smart_title(r.get("Physical Address CITY", "")),
            "state": "TX",
            "zip": z.group(1),
            "lat": lat,
            "lng": lng,
            "phone": norm_phone(r.get("Facility Phone Number")),
            "website": None,
            "capacity": to_int(r.get("Total Licensed Capacity")),
            "cms_rating": None,
            "source": "Texas Health and Human Services Commission - Directory of Assisted Living Facility Providers with an Active License (ALF %s)" % (r.get("Service Type", "").replace("  ", " ").title() or ""),
            "source_url": DIR_URL,
            "retrieved_at": RETRIEVED_AT,
        })

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(out, f, indent=1, ensure_ascii=False)
    print("input rows: %d  written: %d  dropped: %s" % (len(recs), len(out), drop))
    print("memory care: %d" % sum("Memory care" in o["care_types"] for o in out))


if __name__ == "__main__":
    main()
