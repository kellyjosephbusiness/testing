#!/usr/bin/env python3
"""New York State DOH Adult Care Facilities (Adult Homes, Enriched Housing Programs,
and their Assisted Living Residence / SNALR / EALR certifications) -> normalized JSON.

Sources (NYS DOH open data, Socrata on health.data.ny.gov):
  - Health Facility General Information   (vn5v-hh5r): name, address, phone, website, lat/lng, operating certificate
  - Health Facility Certification Information (2g9y-7kqm): bed certifications (capacity, ALR, SNALR, respite, ...)
The standalone "Adult Care Facility Directory" (wssx-idhx) was retired by DOH on 2022-01-15
and points to these two datasets; they are joined on fac_id.

Usage:
  python3 scripts/listings/ny-acf.py --download   # fetch raw files, then normalize
  python3 -I scripts/listings/ny-acf.py           # normalize already-downloaded raw files
"""
import json
import os
import re
import subprocess
import sys
import time

SOURCE = "ny-acf"
RETRIEVED_AT = "2026-12-18"
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
RAW_DIR = os.path.join(ROOT, "data", "listings", "raw", SOURCE)
OUT = os.path.join(ROOT, "data", "listings", "normalized", SOURCE + ".json")
GENERAL = os.path.join(RAW_DIR, "general_info.json")
CERT = os.path.join(RAW_DIR, "certification_info.json")

WHERE = "%24where=description%20in('Adult%20Home','Enriched%20Housing%20Program')&%24limit=50000"
URLS = {
    GENERAL: "https://health.data.ny.gov/resource/vn5v-hh5r.json?" + WHERE,
    CERT: "https://health.data.ny.gov/resource/2g9y-7kqm.json?" + WHERE,
}
SOURCE_URL = "https://health.data.ny.gov/Health/Health-Facility-General-Information/vn5v-hh5r"

SMALL = {"of", "and", "the", "at", "in", "on", "for", "a", "an", "to", "by"}


def download():
    os.makedirs(RAW_DIR, exist_ok=True)
    for path, url in URLS.items():
        subprocess.run(["curl", "-sSf", "-A", "listings-collector/1.0", "-o", path, url], check=True)
        time.sleep(1.5)  # robots.txt crawl-delay 1


def smart_title(s):
    """Title-case only if the string is ALL CAPS (keeps existing mixed case)."""
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s or s != s.upper():
        return s
    words = s.lower().split(" ")
    out = []
    for i, w in enumerate(words):
        if i > 0 and w in SMALL:
            out.append(w)
        else:
            out.append("-".join(p[:1].upper() + p[1:] for p in w.split("-")))
    return " ".join(out)


def clean_phone(p):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d.startswith("1"):
        d = d[1:]
    if len(d) != 10:
        return None
    return "(%s) %s-%s" % (d[:3], d[3:6], d[6:])


def clean_website(w):
    """Socrata URL columns export as 'label#url#'. Prefer the url part."""
    if not w:
        return None
    parts = [p.strip() for p in w.split("#") if p.strip()]
    cand = None
    for p in parts:
        if p.lower().startswith("http"):
            cand = p
            break
    if cand is None and parts:
        cand = parts[0]
    if not cand or "." not in cand or " " in cand:
        return None
    if not cand.lower().startswith("http"):
        cand = "http://" + cand
    return cand


def to_num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return int(f) if f.is_integer() else f


def main():
    if "--download" in sys.argv:
        download()
    with open(GENERAL) as f:
        general = json.load(f)
    with open(CERT) as f:
        certs = json.load(f)

    beds = {}
    for c in certs:
        if c.get("attribute_type") != "Bed":
            continue
        n = to_num(c.get("measure_value"))
        beds.setdefault(c["fac_id"], {})[c.get("attribute_value")] = n

    records, dropped = [], 0
    for g in general:
        fid = g.get("fac_id")
        name = smart_title(g.get("facility_name"))
        addr = " ".join(x.strip() for x in [g.get("address1") or "", g.get("address2") or ""] if x.strip())
        addr = smart_title(addr)
        city = smart_title(g.get("city"))
        zipm = re.match(r"\s*(\d{5})", g.get("fac_zip") or "")
        if not (fid and name and addr and city and zipm):
            dropped += 1
            continue
        b = beds.get(fid, {})
        care = ["Assisted living"]
        if b.get("Special Needs Assisted Living Residence (SNALR)") or b.get("Dementia"):
            care.append("Memory care")
        if b.get("Respite"):
            care.append("Respite care")

        lic_type = g.get("description")
        certs_held = [k for k in (
            "Assisted Living Residence (ALR)",
            "Enhanced Assisted Living Residence (EALR)",
            "Special Needs Assisted Living Residence (SNALR)",
            "Assisted Living Program (ALP)",
        ) if b.get(k)]
        status = "Licensed - " + lic_type
        if certs_held:
            status += " (" + ", ".join(re.sub(r".*\((\w+)\)", r"\1", k) for k in certs_held) + ")"

        lat, lng = to_num(g.get("latitude")), to_num(g.get("longitude"))
        if lat is not None and not (40 <= lat <= 45.1 and -80 <= lng <= -71.5):
            lat = lng = None

        records.append({
            "id": "%s-%s" % (SOURCE, fid),
            "name": name,
            "care_types": care,
            "license_number": (g.get("opcert_num") or "").strip() or None,
            "license_state": "NY",
            "license_status": status,
            "address": addr,
            "city": city,
            "state": "NY",
            "zip": zipm.group(1),
            "lat": lat,
            "lng": lng,
            "phone": clean_phone(g.get("fac_phone")),
            "website": clean_website(g.get("web_site")),
            "capacity": b.get("Overall Capacity (AH/EHP)"),
            "cms_rating": None,
            "source": SOURCE,
            "source_url": SOURCE_URL,
            "retrieved_at": RETRIEVED_AT,
        })

    records.sort(key=lambda r: (r["city"], r["name"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(records, f, indent=2, ensure_ascii=False)
    print("wrote %d records (%d dropped) -> %s" % (len(records), dropped, OUT))


if __name__ == "__main__":
    main()
