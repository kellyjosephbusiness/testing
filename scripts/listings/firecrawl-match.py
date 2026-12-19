#!/usr/bin/env python3
"""Score Firecrawl search results to find each pilot listing's OWN official website.

Input : data/listings/enrichment/pilot-input.jsonl
        data/listings/enrichment/search-results.jsonl  (one row per search op: {tag, web:[...]})
Output: data/listings/enrichment/match-candidates.jsonl
        one row per listing: id, best candidate, confidence (high/medium/low/none), reasons,
        plus the other non-directory candidates for human/agent review.

Rules (from the task brief):
  * accept only the operator's own domain (a chain's own domain counts: brookdale.com, atria...)
  * reject directories / aggregators / social / maps / government
  * confidence: high   = name match + (address or phone in snippet/url), or chain page with address
                medium = strong name match in domain or title, no address/phone evidence
                low    = weak evidence (kept as a lead only; website stays null)
"""
import json, re, pathlib, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[2]
ENR = ROOT / "data/listings/enrichment"

# Directory / aggregator / social / maps / gov / real-estate domains. Never accepted.
BLOCK = """
aplaceformom.com caring.com seniorly.com senioradvisor.com assistedliving.org yelp.com facebook.com
fb.com instagram.com linkedin.com twitter.com x.com youtube.com tiktok.com pinterest.com google.com
maps.google.com goo.gl waze.com mapquest.com apple.com bing.com yahoo.com
seniors.fyi findrcfe.com carescout.com seniorhousingnet.com assistedlivingfacilities.org
payingforseniorcare.com seniorcarefinder.com agingcare.com medicare.gov after55.com senioradvice.com
theseniorlist.com seniorliving.org seniorliving.com assistedliving.com familyassets.com care.com bbb.org
yellowpages.com superpages.com manta.com chamberofcommerce.com npiprofile.com nursa.com glassdoor.com
indeed.com zillow.com loopnet.com nextdoor.com carelistings.com careavailability.com
seniorcareauthority.com mylivingchoice.com usacarefind.com homes.com findseniorlivingnow.com
miradorliving.com livingpath.com olera.care uborahealth.com carematchclear.com mycaringplan.com
seniorcarehomes.com seniorhomes.net solheimsenior.org seniorguidance.org retirementliving.com
senioradvisor.com newlifestyles.com caredash.com healthgrades.com usnews.com health.usnews.com
nursinghomes.com nursinghomesite.com nursinghome411.org propublica.org opencorporates.com
bizapedia.com dnb.com buzzfile.com corporationwiki.com opengovus.com cms.gov data.cms.gov
ca.gov cdss.ca.gov ccld.dss.ca.gov myflorida.com floridahealthfinder.gov ahca.myflorida.com
texas.gov hhs.texas.gov ny.gov health.ny.gov nyc.gov sunbiz.org apartments.com redfin.com
realtor.com trulia.com rent.com seniorapartments.com 55places.com aarp.org mapcarta.com
assistedlivingdirectory.com eldercareresource.com eldercarelink.com seniorcaredirectory.com
assisted-living-directory.com alfdirectory.com floridaalf.com alfsearch.com seniorhousing.net
seniorlivingnearme.org assistedlivingnearme.org careforth.com mapsus.net cylex.us us-business.info
hotfrog.com brownbook.net yellowbook.com local.com citysearch.com angi.com homeadvisor.com
thumbtack.com wikipedia.org reddit.com quora.com indeed.jobs ziprecruiter.com simplyhired.com
careerbuilder.com myseniorcenter.com seniorly.org carepatrol.com assistedseniorliving.net
findassistedliving.org assistedliving.care seniorhomes.com caringinfo.org medicaid.gov
""".split()
BLOCK_HINTS = ("directory", "finder", "listing", "senioradvis", "careplacement", "placement",
               "nearme", "near-me", "reviews", "compare", "assistedlivingin", "seniorliving-in")

STOP = set("""the a an of at and & by inc llc corp corporation co ltd lp l.p. home homes care
facility residential residence residences assisted living senior seniors center centre ii iii iv
i 1 2 3 4 alf adult for group retirement house services service personal community""".split())


def host(u):
    h = urllib.parse.urlparse(u).hostname or ""
    return h.lower().removeprefix("www.").removeprefix("m.")


def blocked(h):
    if any(h == b or h.endswith("." + b) for b in BLOCK):
        return True
    if h.endswith(".gov") or ".gov." in h:
        return True
    return any(x in h for x in BLOCK_HINTS)


def toks(s):
    s = re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("'s", "s"))
    return [t for t in s.split() if t and t not in STOP]


def digits(s):
    return re.sub(r"\D", "", s or "")


def street_num(addr):
    m = re.match(r"\s*(\d+[-\d]*)", addr or "")
    return m.group(1).split("-")[0] if m else None


def score(listing, r):
    h = host(r["url"])
    if not h or blocked(h):
        return None
    text = f'{r.get("title","")} {r.get("description","")} {r["url"]}'.lower()
    ntoks = toks(listing["name"])
    hflat = re.sub(r"[^a-z0-9]", "", h.split(".")[-2] if h.count(".") >= 1 else h)
    hfull = re.sub(r"[^a-z0-9]", "", h)
    reasons, pts = [], 0
    in_title = [t for t in ntoks if t in toks(r.get("title", "") + " " + r["url"].replace("-", " ").replace("/", " "))]
    in_domain = [t for t in ntoks if len(t) >= 3 and t in hfull]
    if ntoks:
        frac = len(set(in_title)) / len(set(ntoks))
        if frac >= 0.99:
            pts += 3; reasons.append("full name in title/url")
        elif frac >= 0.5:
            pts += 2; reasons.append(f"partial name in title/url ({frac:.0%})")
        if in_domain:
            pts += 2; reasons.append("name token in domain: " + ",".join(in_domain))
    ph = digits(listing.get("phone"))[-10:]
    if ph and (ph in digits(text) or f"{ph[:3]}-{ph[3:6]}-{ph[6:]}" in text or f"{ph[3:6]}-{ph[6:]}" in text):
        pts += 4; reasons.append("phone match")
    sn = street_num(listing.get("address"))
    street_word = next((t for t in toks(listing.get("address", "")) if not t.isdigit() and len(t) > 3), None)
    if sn and re.search(rf"\b{re.escape(sn)}\b", text) and (not street_word or street_word in text):
        pts += 3; reasons.append("address match")
    if listing.get("zip") and listing["zip"][:5] in text:
        pts += 1; reasons.append("zip match")
    if listing["city"].lower() in text:
        pts += 1; reasons.append("city in snippet")
    return {"url": r["url"], "host": h, "title": r.get("title"), "description": r.get("description"),
            "points": pts, "reasons": reasons,
            "evidence": {"addr": "address match" in reasons, "phone": "phone match" in reasons,
                         "name": any("name" in x for x in reasons)}}


def confidence(c):
    if not c:
        return "none"
    e = c["evidence"]
    if e["name"] and (e["addr"] or e["phone"]) and c["points"] >= 7:
        return "high"
    if e["name"] and c["points"] >= 5:
        return "medium"
    return "low"


def main():
    listings = {json.loads(l)["id"]: json.loads(l) for l in open(ENR / "pilot-input.jsonl")}
    results = {}
    for l in open(ENR / "search-results.jsonl"):
        row = json.loads(l)
        results[row["tag"]] = row.get("web") or []
    out = []
    for lid, L in listings.items():
        cands = [c for c in (score(L, r) for r in results.get(lid[:64], [])) if c]
        # collapse to best per host
        best = {}
        for c in cands:
            if c["host"] not in best or c["points"] > best[c["host"]]["points"]:
                best[c["host"]] = c
        ranked = sorted(best.values(), key=lambda c: -c["points"])
        top = ranked[0] if ranked else None
        out.append({"id": lid, "group": L["group"], "name": L["name"], "address": L["address"],
                    "city": L["city"], "state": L["state"], "zip": L["zip"], "phone": L["phone"],
                    "searched": lid[:64] in results, "auto_confidence": confidence(top),
                    "best": top, "others": ranked[1:4]})
    (ENR / "match-candidates.jsonl").write_text("".join(json.dumps(o) + "\n" for o in out))
    from collections import Counter
    print(Counter(o["auto_confidence"] for o in out))
    print(Counter((o["group"], o["auto_confidence"]) for o in out))


if __name__ == "__main__":
    main()
