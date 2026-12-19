#!/usr/bin/env python3
"""Florida AHCA Assisted Living Facilities -> normalized listings JSON.

Source: Florida Agency for Health Care Administration, FloridaHealthFinder
(quality.healthfinder.fl.gov). AHCA does not publish a standalone ALF CSV, but
the public ALF pages embed the full statewide result set as JSON:

  * /Facility-Provider/ALF?&type=0  -> comparison data (beds, county, and the
    "Special Programs and Services" list, which includes an explicit
    "Memory Care" value)
  * /Facility-Search/FacilityLocateSearch?handler=AdvancedSearch (one public,
    no-login POST: type=ALF, all counties, Active/Open) then
    /Facility-Provider/ALF?&type=1 -> locate results with address, ZIP, phone,
    lat/lng, license number and license status.

Three or four requests total. Raw pages are saved under
data/listings/raw/fl-alf/. Run with --offline to re-parse saved raw files.

Usage: python3 -I scripts/listings/fl-alf.py [--offline]
"""
import http.cookiejar
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
RAW = os.path.join(ROOT, "data", "listings", "raw", "fl-alf")
OUT = os.path.join(ROOT, "data", "listings", "normalized", "fl-alf.json")
BASE = "https://quality.healthfinder.fl.gov"
COMPARE_URL = BASE + "/Facility-Provider/ALF?&type=0"
SEARCH_PAGE = BASE + "/Facility-Search/FacilityLocateSearch?type=ALF"
SEARCH_POST = BASE + "/Facility-Search/FacilityLocateSearch?handler=AdvancedSearch"
LOCATE_URL = BASE + "/Facility-Provider/ALF?&type=1"
RETRIEVED_AT = "2026-12-18"
UA = "Mozilla/5.0 (compatible; listings-research/1.0)"

# Per AHCA Facility Locator Glossary: "In Review" = renewal application being processed,
# "services can be provided"; "Provisional" = change-of-ownership license allowing operation.
# Litigation (deny/revoke action), Suspended, Inactive, Pending Denied Renewal are dropped.
KEEP_STATUS = {"LICENSED", "IN REVIEW", "PROVISIONAL"}
SMALL = {"of", "and", "the", "at", "in", "on", "for", "by", "a", "an", "to"}
KEEP_UPPER = {"ALF", "LLC", "INC", "II", "III", "IV", "VI", "VII", "LLP", "PA", "PLLC",
              "USA", "NE", "NW", "SE", "SW", "ECC", "LNS", "LMH", "FL", "RN", "LP", "CCRC", "MD", "DBA"}


def fetch_all():
    os.makedirs(RAW, exist_ok=True)
    cj = http.cookiejar.CookieJar()
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
    opener.addheaders = [("User-Agent", UA)]

    def get(url):
        with opener.open(url, timeout=180) as r:
            return r.read().decode("utf-8", "replace")

    compare = get(COMPARE_URL)
    open(os.path.join(RAW, "alf_compare_type0.html"), "w").write(compare)
    time.sleep(2)
    page = get(SEARCH_PAGE)
    m = re.search(r'name="__RequestVerificationToken" type="hidden" value="([^"]+)"', page)
    if not m:
        sys.exit("could not find request token on search page")
    form = {
        "FacilityTypeSelection": "ALF", "FacilityProviderType": "ALF", "SearchType": "1",
        "OpenClosed_LicenseStatus": "", "countySelection": "", "IsForProfit": "",
        "CurrentEmergencyActions": "", "__RequestVerificationToken": m.group(1),
    }
    time.sleep(2)
    req = urllib.request.Request(SEARCH_POST, data=urllib.parse.urlencode(form).encode())
    with opener.open(req, timeout=180) as r:  # follows the 302 to type=1
        locate = r.read().decode("utf-8", "replace")
    if "const data" not in locate:
        time.sleep(2)
        locate = get(LOCATE_URL)
    open(os.path.join(RAW, "alf_locate_type1.html"), "w").write(locate)


def embedded_data(path):
    s = open(path, encoding="utf-8").read()
    i = s.index("const data = ") + len("const data = ")
    obj, _ = json.JSONDecoder().raw_decode(s[i:])
    return obj


def title(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s:
        return s
    if s != s.upper():
        return s
    out = []
    for idx, w in enumerate(s.split(" ")):
        bare = re.sub(r"[^A-Za-z]", "", w)
        if bare in KEEP_UPPER and bare == w.strip(",.()").upper():
            out.append(w)
        elif idx > 0 and w.lower() in SMALL:
            out.append(w.lower())
        else:
            t = "-".join("'".join(p[:1].upper() + p[1:].lower() for p in seg.split("'"))
                         for seg in w.split("-"))
            t = re.sub(r"\bMc([a-z])", lambda mm: "Mc" + mm.group(1).upper(), t)
            out.append(t)
    return " ".join(out)


def phone(p, ext):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d.startswith("1"):
        d = d[1:]
    if len(d) != 10:
        return None
    s = f"({d[:3]}) {d[3:6]}-{d[6:]}"
    if ext and ext.strip():
        s += f" x{ext.strip()}"
    return s


def main():
    if "--offline" not in sys.argv:
        fetch_all()
    compare = embedded_data(os.path.join(RAW, "alf_compare_type0.html"))
    locate = embedded_data(os.path.join(RAW, "alf_locate_type1.html"))

    sections = {}
    for part in compare:
        if part and isinstance(part[0], dict) and "LABEL" in part[0]:
            sections[part[0]["LABEL"]] = part[1:]
    features = sections.get("SCComparisonToolResult_FeatureResults", [])
    main_rows = sections.get("SCComparisonToolResult_MainResults", [])
    lic_to_file = {r["LIC_ID"]: r["FileNumber"] for r in main_rows}
    memory = set()
    for f in features:
        if f.get("CategoryName") == "Special Programs and Services":
            vals = [v.strip().lower() for v in (f.get("ValueList") or "").split("|")]
            if "memory care" in vals and f["LIC_ID"] in lic_to_file:
                memory.add(lic_to_file[f["LIC_ID"]])

    rows = locate[0] if locate and isinstance(locate[0], list) else locate
    out, seen, dropped = [], set(), 0
    for r in rows:
        if not isinstance(r, dict) or "Name" not in r:
            continue
        status = (r.get("LicenseStatus") or "").strip().upper()
        if r.get("IsClosed") == "True" or status not in KEEP_STATUS:
            dropped += 1
            continue
        if "assisted living" not in (r.get("FacilityType") or "").lower():
            dropped += 1
            continue
        lic = (r.get("LicenseNumber") or "").strip() or None
        key = lic or r.get("FileNumber")
        if key in seen:
            continue
        seen.add(key)
        zip5 = re.sub(r"\D", "", r.get("Zip") or "")[:5]
        addr = " ".join(x for x in [(r.get("Address") or "").strip(), (r.get("Address2") or "").strip()] if x)
        if not r.get("Name", "").strip() or not addr or len(zip5) != 5:
            dropped += 1
            continue
        try:
            lat = float(r["Latitude"]); lng = float(r["Longitude"])
            if lat == 0 or lng == 0:
                lat = lng = None
        except (KeyError, TypeError, ValueError):
            lat = lng = None
        try:
            cap = int(r.get("BedCount") or "") or None
        except ValueError:
            cap = None
        care = ["Assisted living"]
        if r.get("FileNumber") in memory:
            care.append("Memory care")
        out.append({
            "id": f"fl-alf-{key}",
            "name": title(r["Name"]),
            "care_types": care,
            "license_number": lic,
            "license_state": "FL",
            "license_status": status.title(),
            "address": title(addr),
            "city": title(r.get("City")),
            "state": "FL",
            "zip": zip5,
            "lat": lat,
            "lng": lng,
            "phone": phone(r.get("PhoneNumber"), r.get("PhoneExtension")),
            "website": None,
            "capacity": cap,
            "cms_rating": None,
            "source": "Florida Agency for Health Care Administration (FloridaHealthFinder) - Assisted Living Facilities",
            "source_url": LOCATE_URL,
            "retrieved_at": RETRIEVED_AT,
        })
    out.sort(key=lambda x: (x["city"], x["name"]))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as fh:
        json.dump(out, fh, indent=1, ensure_ascii=False)
    print(f"rows={len(rows)} kept={len(out)} dropped={dropped} memory_care={sum('Memory care' in x['care_types'] for x in out)}")


if __name__ == "__main__":
    main()
