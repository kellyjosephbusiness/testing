"""Build the detailed profile data for every listing from the raw government files.

The merged listings (listings.json) keep only the common fields. The raw files hold much more:
CMS star ratings, staffing hours, inspections and fines for nursing homes; services and quality
measures for home health agencies; licensee, administrator, activities, nurse availability,
special programs and inspection counts from the state files.

Input:  data/listings/listings.json and data/listings/raw/*
Output: data/listings/site/details/XX.json  - {slug: details}, sharded by the first two hex
                                               characters of md5(slug) so a profile page reads one
                                               small file
        data/listings/site/details-meta.json - national averages used for comparisons
        data/listings/details-extras.json    - short fields for listing cards (read by
                                               build-site-index.py)

Run: python3 -I scripts/listings/build-details.py   (then build-site-index.py)
"""

import csv
import hashlib
import importlib.util
import json
import pathlib
import re
import statistics
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parents[2]
RAW = ROOT / "data/listings/raw"
SITE = ROOT / "data/listings/site"


def num(v, kind=float):
    try:
        v = str(v).replace(",", "").strip()
        if v in ("", "-", "Not Available", "N/A"):
            return None
        return kind(float(v)) if kind is int else round(float(v), 2)
    except (TypeError, ValueError):
        return None


def yes(v):
    return str(v).strip().upper() in ("Y", "YES", "TRUE")


def iso(d):
    """Accepts YYYY-MM-DD, MM/DD/YYYY, M/D/YYYY, or ISO timestamps. Returns YYYY-MM-DD or None."""
    d = str(d or "").strip()
    if not d or d == "-":
        return None
    m = re.match(r"^(\d{4})-(\d{2})-(\d{2})", d)
    if m:
        return m.group(0)
    m = re.match(r"^(\d{1,2})/(\d{1,2})/(\d{4})$", d)
    if m:
        return f"{m.group(3)}-{int(m.group(1)):02d}-{int(m.group(2)):02d}"
    return None


def title(s):
    s = re.sub(r"\s+", " ", (s or "").strip())
    if not s:
        return None
    if s != s.upper():
        return s
    small = {"of", "and", "the", "at", "in", "on", "for", "by", "a", "an", "to"}
    keep = {"LLC", "INC", "LP", "LLP", "PC", "II", "III", "IV", "USA", "RCFE", "CCRC", "DBA", "SNF"}
    out = []
    for i, w in enumerate(s.split(" ")):
        bare = re.sub(r"[^A-Za-z]", "", w)
        if bare in keep:
            out.append(w)
        elif i > 0 and w.lower() in small:
            out.append(w.lower())
        else:
            out.append("-".join(p[:1].upper() + p[1:].lower() for p in w.split("-")))
    return " ".join(out)


def ownership(s):
    s = (s or "").strip()
    if not s or s == "-":
        return None
    low = s.lower()
    if "non" in low and "profit" in low or "non-profit" in low or "nonprofit" in low:
        base = "Nonprofit"
    elif "government" in low or "city" in low or "county" in low or "state" in low or "federal" in low:
        base = "Government"
    elif "profit" in low or "proprietary" in low:
        base = "For profit"
    else:
        return title(s)
    detail = s.split(" - ", 1)[1] if " - " in s else None
    return f"{base} ({detail.lower()})" if detail else base


# ---------------------------------------------------------------- sources

def nursing_homes():
    out = {}
    path = next((RAW / "cms-nursing-homes").glob("NH_ProviderInfo_*.csv"))
    for r in csv.DictReader(open(path, encoding="utf-8-sig", errors="replace")):
        ccn = r["CMS Certification Number (CCN)"]
        out[f"cms-nursing-homes-{ccn}"] = {
            "ccn": ccn,
            "overall": num(r["Overall Rating"], int),
            "health": num(r["Health Inspection Rating"], int),
            "staffing": num(r["Staffing Rating"], int),
            "quality": num(r["QM Rating"], int),
            "longStay": num(r["Long-Stay QM Rating"], int),
            "shortStay": num(r["Short-Stay QM Rating"], int),
            "beds": num(r["Number of Certified Beds"], int),
            "residents": num(r["Average Number of Residents per Day"]),
            "ownership": ownership(r["Ownership Type"]),
            "providerType": r["Provider Type"] or None,
            "inHospital": yes(r["Provider Resides in Hospital"]),
            "legalName": title(r["Legal Business Name"]),
            "since": iso(r["Date First Approved to Provide Medicare and Medicaid Services"]),
            "chain": title(r["Chain Name"]),
            "chainSize": num(r["Number of Facilities in Chain"], int),
            "chainRating": num(r["Chain Average Overall 5-star Rating"]),
            "ccrc": yes(r["Continuing Care Retirement Community"]),
            "specialFocus": r["Special Focus Status"] or None,
            "abuse": yes(r["Abuse Icon"]),
            "newOwner": yes(r["Provider Changed Ownership in Last 12 Months"]),
            "council": r["With a Resident and Family Council"] if r["With a Resident and Family Council"] not in ("", "None") else None,
            "sprinklers": r["Automatic Sprinkler Systems in All Required Areas"] or None,
            "county": title(r["County/Parish"]),
            "hours": {
                "aide": num(r["Reported Nurse Aide Staffing Hours per Resident per Day"]),
                "lpn": num(r["Reported LPN Staffing Hours per Resident per Day"]),
                "rn": num(r["Reported RN Staffing Hours per Resident per Day"]),
                "total": num(r["Reported Total Nurse Staffing Hours per Resident per Day"]),
                "weekend": num(r["Total number of nurse staff hours per resident per day on the weekend"]),
                "pt": num(r["Reported Physical Therapist Staffing Hours per Resident Per Day"]),
            },
            "turnover": {
                "nurses": num(r["Total nursing staff turnover"]),
                "rn": num(r["Registered Nurse turnover"]),
                "admins": num(r["Number of administrators who have left the nursing home"], int),
            },
            "inspection": {
                "date": iso(r["Rating Cycle 1 Standard Survey Health Date"]),
                "deficiencies": num(r["Rating Cycle 1 Total Number of Health Deficiencies"], int),
                "complaints": num(r["Rating Cycle 1 Number of Complaint Health Deficiencies"], int),
                "prevDate": iso(r["Rating Cycle 2 Standard Health Survey Date"]),
                "prevDeficiencies": num(r["Rating Cycle 2/3 Total Number of Health Deficiencies"], int),
                "infection": num(r["Number of Citations from Infection Control Inspections"], int),
                "stale": yes(r["Most Recent Health Inspection More Than 2 Years Ago"]),
            },
            "fines": num(r["Number of Fines"], int),
            "fineDollars": num(r["Total Amount of Fines in Dollars"]),
            "denials": num(r["Number of Payment Denials"], int),
            "penalties": num(r["Total Number of Penalties"], int),
        }
    return out


HH_SERVICES = [
    ("Offers Nursing Care Services", "Nursing care"),
    ("Offers Physical Therapy Services", "Physical therapy"),
    ("Offers Occupational Therapy Services", "Occupational therapy"),
    ("Offers Speech Pathology Services", "Speech therapy"),
    ("Offers Medical Social Services", "Medical social services"),
    ("Offers Home Health Aide Services", "Home health aide"),
]
HH_MEASURES = [
    ("timely", "How often the home health team began their patients' care in a timely manner", "Started care on time", True),
    ("walking", "How often patients got better at walking or moving around", "Patients got better at walking or moving around", True),
    ("bed", "How often patients got better at getting in and out of bed", "Patients got better at getting in and out of bed", True),
    ("bathing", "How often patients got better at bathing", "Patients got better at bathing", True),
    ("breathing", "How often patients' breathing improved", "Patients' breathing improved", True),
    ("meds", "How often patients got better at taking their drugs correctly by mouth", "Patients got better at taking medicines correctly", True),
    ("falls", "Percent of Residents Experiencing One or More Falls with Major Injury", "Patients who had a fall with major injury", False),
]


def home_health():
    out = {}
    path = next((RAW / "cms-home-health").glob("HH_Provider_*.csv"))
    for r in csv.DictReader(open(path, encoding="utf-8-sig", errors="replace")):
        ccn = r["CMS Certification Number (CCN)"]
        out[f"cms-home-health-{ccn}"] = {
            "ccn": ccn,
            "ownership": ownership(r["Type of Ownership"]),
            "services": [label for col, label in HH_SERVICES if yes(r.get(col))],
            "since": iso(r["Certification Date"]),
            "star": num(r["Quality of patient care star rating"]),
            "measures": {k: num(r.get(col)) for k, col, _, _ in HH_MEASURES},
            "homeTime": r.get("DTC Performance Categorization") or None,
            "readmission": r.get("PPR Performance Categorization") or None,
            "spending": num(r.get("How much Medicare spends on an episode of care at this agency, compared to Medicare spending across all agencies nationally")),
        }
    return out


def hospice():
    out = {}
    path = next((RAW / "cms-hospice").glob("Hospice_General-Information_*.csv"))
    for r in csv.DictReader(open(path, encoding="utf-8-sig", errors="replace")):
        ccn = r["CMS Certification Number (CCN)"]
        out[f"cms-hospice-{ccn}"] = {
            "ccn": ccn,
            "ownership": ownership(r["Ownership Type"]),
            "since": iso(r["Certification Date"]),
            "county": title(r["County/Parish"]),
        }
    return out


def california():
    out = {}
    for r in csv.DictReader(open(RAW / "ca-rcfe/rcfe.csv", encoding="utf-8-sig", errors="replace")):
        ftype = (r["facility_type"] or "").replace("RCFE-", "").strip()
        out[f"ca-rcfe-{r['facility_number']}"] = {
            "type": "Continuing care retirement community" if "CONTINUING" in ftype else "Residential care for the elderly (assisted living)",
            "licensee": title(r["licensee"]),
            "administrator": title(r["facility_administrator"]),
            "county": title(r["county_name"]),
            "capacity": num(r["facility_capacity"], int),
            "since": iso(r["license_first_date"]),
            "status": title(r["facility_status"]),
        }
    return out


def florida():
    def embedded(p):
        s = open(p, encoding="utf-8").read()
        i = s.index("const data = ") + len("const data = ")
        return json.JSONDecoder().raw_decode(s[i:])[0]

    compare = embedded(RAW / "fl-alf/alf_compare_type0.html")
    locate = embedded(RAW / "fl-alf/alf_locate_type1.html")
    sec = {p[0]["LABEL"]: p[1:] for p in compare if p and isinstance(p[0], dict) and "LABEL" in p[0]}
    main_by_lic = {m["LIC_ID"]: m for m in sec.get("SCComparisonToolResult_MainResults", [])}
    feats = defaultdict(dict)
    for f in sec.get("SCComparisonToolResult_FeatureResults", []):
        vals = [v.strip() for v in (f.get("ValueList") or "").split("|") if v.strip() and v.strip() != "Other"]
        feats[f["LIC_ID"]][f["CategoryName"]] = vals
    by_file = {}
    for lic_id, m in main_by_lic.items():
        ft = feats.get(lic_id, {})
        nurse = (ft.get("Nurse Availability") or [None])[0]
        by_file[m["FileNumber"]] = {
            "county": title(m.get("County")),
            "beds": num(m.get("BedCount"), int),
            "activities": ft.get("Activities", []),
            "nurse": {
                "Direct 24hr": "Nurse on staff 24 hours",
                "3rd Party 24hr": "Contracted nurse available 24 hours",
                "Direct Part-Time": "Nurse on staff part-time",
                "3rd Party Part-Time": "Contracted nurse part-time",
                "None": "No nurse on staff",
            }.get(nurse, nurse),
            "programs": ft.get("Special Programs and Services", []),
            "deficiencies": num(m.get("DeficienciesCount"), int),
            "serious": sum(num(m.get(k), int) or 0 for k in ("DefClass1Count", "DefClass2Count")),
            "complaints": num(m.get("ComplaintCount"), int),
            "sanctions": num(m.get("SanctionCount"), int),
            "fineDollars": num(m.get("FineAmount")),
            "emergency": bool((m.get("ActiveEmergencyAction") or "").strip()),
        }
    rows = locate[0] if locate and isinstance(locate[0], list) else locate
    out = {}
    for r in rows:
        if not isinstance(r, dict) or "Name" not in r:
            continue
        key = (r.get("LicenseNumber") or "").strip() or r.get("FileNumber")
        d = by_file.get(r.get("FileNumber"))
        if d:
            out[f"fl-alf-{key}"] = d
    return out


def texas():
    spec = importlib.util.spec_from_file_location("tx", ROOT / "scripts/listings/tx-alf.py")
    tx = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(tx)
    rows = tx.to_dicts(tx.read_xlsx(str(RAW / "tx-alf/al.xlsx")), "Facility Name")

    def xdate(v):
        try:
            return tx.excel_date(v)
        except Exception:
            return None

    out = {}
    for r in rows:
        lic = (r.get("License No") or "").strip()
        if not lic:
            continue
        alz = num(r.get("Alzheimer Capacity"), int) or 0
        out[f"tx-alf-{lic}"] = {
            "county": title(r.get("County")),
            "serviceType": {"TYPE A": "Type A (residents can evacuate on their own)", "TYPE B": "Type B (staff help residents evacuate)"}.get(
                (r.get("Service Type") or "").strip().upper(), title(r.get("Service Type"))
            ),
            "since": iso(xdate(r.get("Initial License Date")) or ""),
            "expires": iso(xdate(r.get("License Expiration Date")) or ""),
            "alzheimerBeds": alz or None,
            "medicaidBeds": num(r.get("Medicaid Only Beds"), int) or None,
            "owner": title(r.get("Owner_")),
            "entity": r.get("Type of Entity") or None,
            "administrator": title(r.get("Administrator")),
            "manager": title(r.get("Management Company_")),
        }
    return out


def new_york():
    gen = json.load(open(RAW / "ny-acf/general_info.json"))
    certs = defaultdict(list)
    for c in json.load(open(RAW / "ny-acf/certification_info.json")):
        if c.get("attribute_type") == "Bed" and c.get("measure_value"):
            certs[c["fac_id"]].append({"type": c.get("attribute_value"), "beds": num(c.get("measure_value"), int)})
    out = {}
    for g in gen:
        out[f"ny-acf-{g['fac_id']}"] = {
            "type": g.get("description"),
            "since": iso(g.get("fac_opn_dat")),
            "county": g.get("county"),
            "operator": g.get("operator_name"),
            "ownership": g.get("ownership_type"),
            "certs": certs.get(g["fac_id"], []),
        }
    return out


# ---------------------------------------------------------------- build

def avg(values):
    vals = [v for v in values if isinstance(v, (int, float))]
    return round(statistics.mean(vals), 2) if vals else None


def main():
    rows = json.loads((ROOT / "data/listings/listings.json").read_text())
    sources = {
        "nh": nursing_homes(),
        "hh": home_health(),
        "hospice": hospice(),
        "ca": california(),
        "fl": florida(),
        "tx": texas(),
        "ny": new_york(),
    }
    prefix = {"nh": "cms-nursing-homes-", "hh": "cms-home-health-", "hospice": "cms-hospice-", "ca": "ca-rcfe-", "fl": "fl-alf-", "tx": "tx-alf-", "ny": "ny-acf-"}

    shards = defaultdict(dict)
    extras = {}
    found = defaultdict(int)
    for r in rows:
        d = {}
        for mid in r.get("merged_ids", [r["id"]]):
            for key, table in sources.items():
                if mid.startswith(prefix[key]) and mid in table and key not in d:
                    d[key] = table[mid]
                    found[key] += 1
        if not d:
            continue
        slug = r["slug"]
        shards[hashlib.md5(slug.encode()).hexdigest()[:2]][slug] = d

        # Short card fields
        nh, hh, ca, fl, tx, ny = (d.get(k) for k in ("nh", "hh", "ca", "fl", "tx", "ny"))
        part_of = (nh or {}).get("chain") or (tx or {}).get("manager") or None
        sinces = [x.get("since") for x in d.values() if x.get("since")]
        hl = []
        if fl and fl.get("nurse") == "Nurse on staff 24 hours":
            hl.append("24-hour nurse")
        if nh and nh.get("providerType") == "Medicare and Medicaid":
            hl.append("Medicare & Medicaid")
        elif nh and nh.get("providerType"):
            hl.append(nh["providerType"])
        if hh:
            hl += [s for s in hh["services"] if s in ("Physical therapy", "Home health aide")]
        if fl:
            hl += [p for p in fl["programs"] if p in ("Memory Care", "Physical Therapy", "Pet Therapy")]
        if tx and tx.get("alzheimerBeds"):
            hl.append("Alzheimer's certified")
        if ny:
            hl += [c["type"].split(" (")[0] for c in ny["certs"][:2] if c.get("type")]
        if nh and nh.get("ccrc"):
            hl.append("Part of a CCRC")
        extras[slug] = {
            "pt": part_of,
            "y": min(sinces)[:4] if sinces else None,
            "cn": next((x.get("county") for x in d.values() if x.get("county")), None),
            "own": next((x.get("ownership") for x in d.values() if x.get("ownership")), None),
            "hl": list(dict.fromkeys(hl))[:4],
        }

    nh_all = list(sources["nh"].values())
    hh_all = list(sources["hh"].values())
    meta = {
        "nh": {
            "hours": {k: avg(x["hours"][k] for x in nh_all) for k in ("aide", "lpn", "rn", "total", "weekend", "pt")},
            "turnover": {k: avg(x["turnover"][k] for x in nh_all) for k in ("nurses", "rn")},
            "deficiencies": avg(x["inspection"]["deficiencies"] for x in nh_all),
        },
        "hh": {"measures": {k: avg(x["measures"][k] for x in hh_all) for k, _, _, _ in HH_MEASURES}},
        "hhLabels": {k: [label, higher] for k, _, label, higher in HH_MEASURES},
    }

    out = SITE / "details"
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.json"):
        old.unlink()
    for key, data in shards.items():
        (out / f"{key}.json").write_text(json.dumps(data, separators=(",", ":")))
    (SITE / "details-meta.json").write_text(json.dumps(meta, separators=(",", ":")))
    (ROOT / "data/listings/details-extras.json").write_text(json.dumps(extras, separators=(",", ":")))
    print(f"details for {sum(len(s) for s in shards.values())} listings in {len(shards)} shards; matched: {dict(found)}")


if __name__ == "__main__":
    main()
