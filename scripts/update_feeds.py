#!/usr/bin/env python3
"""Daily snapshot of recent neutron-star / dense-matter / GW papers.

Writes _data/live_feeds.json:
  papers.arxiv  - newest arXiv preprints (astro-ph.HE, nucl-th, gr-qc, hep-ph)
  papers.aps / aas / other - recent journal papers from Crossref
Existing 'conferences' and 'positions' keys in the file are kept untouched.
Run by .github/workflows/update-feeds.yml. Nothing is invented: if a source
fails, its previous snapshot is kept.
Optional: set FEED_CONTACT (an email) in the workflow env to identify yourself
politely to Crossref; it is read from the environment, never stored in the repo.
"""
import json, os, re, sys, time, datetime as dt
import urllib.request, urllib.parse
import xml.etree.ElementTree as ET

OUT = "_data/live_feeds.json"
_contact = os.environ.get("FEED_CONTACT", "")
UA = {"User-Agent": "homepage-feed-bot/1.0" + (" (mailto:%s)" % _contact if _contact else "")}

RELEVANT = re.compile(
    r"neutron|compact (star|object)|pulsar|dense (nuclear |baryonic )?matter|equation of state|hyperon|"
    r"quark|quarkyonic|tidal deformab|f-mode|quasinormal|magnetar|kilonova|binary neutron|nuclear matter|"
    r"symmetry energy|admixed|gravitational[ -]wave", re.I)
TITLE_REL = re.compile(r"neutron[- ]stars?|proto-?neutron|compact[- ]stars?|pulsar|magnetar|kilonova|dense (nuclear |baryonic |quark )?matter|"
    r"equation[- ]of[- ]state|hyperon|quark (matter|star)|tidal (deformab|love)|admixed|dark[- ]matter.*(star|stellar)|"
    r"(star|stellar).*dark[- ]matter|gravitational[- ]wave.*(neutron|dense|equation|tidal|kilonova|merger)|"
    r"(neutron|kilonova|merger).*gravitational[- ]wave", re.I)
STRICT = re.compile(r"neutron|compact (star|object)|pulsar|dense (nuclear |baryonic )?matter|equation of state|"
                    r"hyperon|quarkyonic|tidal deformab|magnetar|kilonova|nuclear matter|symmetry energy|admixed", re.I)

JOURNALS = {
    "aps": ["2470-0010", "2470-0029", "2469-9985", "2469-9993", "0031-9007", "1079-7114", "2643-1564"],
    "aas": ["0004-637X", "1538-4357", "2041-8205", "2041-8213", "0067-0049", "1538-4365"],
    "other": ["0035-8711", "1365-2966", "1475-7516", "2212-6864"],
}
TITLE_QUERIES = ["neutron star", "dense matter equation of state", "compact star gravitational wave"]


def get(url, timeout=40):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def topic(t):
    t = t.lower()
    if re.search(r"dark matter|admixed", t): return "Dark Matter"
    if re.search(r"f-mode|oscillat|quasinormal|asteroseism", t): return "Oscillations"
    if re.search(r"gravitational[ -]wave|tidal|merger|kilonova", t): return "Gravitational Waves"
    if re.search(r"equation of state|hyperon|quark|nuclear matter|symmetry energy", t): return "EoS"
    return "Neutron Stars"


def arxiv_papers(limit=18):
    cats = "cat:astro-ph.HE+OR+cat:nucl-th+OR+cat:gr-qc+OR+cat:hep-ph+OR+cat:nucl-ex"
    kw = "+OR+".join('abs:%22' + k.replace(" ", "+") + '%22' for k in
                     ["neutron star", "neutron stars", "dense matter", "equation of state", "compact star",
                      "pulsar", "hyperon", "tidal deformability", "nuclear matter"])
    url = ("http://export.arxiv.org/api/query?search_query=(" + cats + ")+AND+(" + kw + ")"
           "&sortBy=submittedDate&sortOrder=descending&max_results=100")
    ns = {"a": "http://www.w3.org/2005/Atom"}
    root = ET.fromstring(get(url))
    out, seen = [], set()
    for e in root.findall("a:entry", ns):
        title = re.sub(r"\s+", " ", e.findtext("a:title", "", ns)).strip()
        abs_ = re.sub(r"\s+", " ", e.findtext("a:summary", "", ns)).strip()
        if not TITLE_REL.search(title): continue
        idv = e.findtext("a:id", "", ns).rsplit("/abs/", 1)[-1]
        idv = re.sub(r"v\d+$", "", idv)
        if idv in seen: continue
        seen.add(idv)
        out.append({"title": title, "abs": abs_[:400], "date": e.findtext("a:published", "", ns)[:10],
                    "source": "arXiv:" + idv, "href": "https://arxiv.org/abs/" + idv, "topic": topic(title + " " + abs_)})
        if len(out) >= limit: break
    return out


def crossref(issns, days=150):
    since = (dt.date.today() - dt.timedelta(days=days)).isoformat()
    flt = ",".join(["issn:" + i for i in issns] + ["from-pub-date:" + since, "type:journal-article"])
    found, seen = [], set()
    for q in TITLE_QUERIES:
        url = ("https://api.crossref.org/works?rows=40&query.title=" + urllib.parse.quote(q) +
               "&filter=" + flt + "&sort=published&order=desc&select=DOI,title,author,container-title,short-container-title,issued,published,volume,page,article-number,URL")
        for it in json.loads(get(url)).get("message", {}).get("items", []):
            title = re.sub(r"<[^>]+>|\s+", " ", (it.get("title") or [""])[0]).strip()
            if not title or not TITLE_REL.search(title) or it.get("DOI") in seen: continue
            seen.add(it.get("DOI"))
            dp = ((it.get("published") or it.get("issued") or {}).get("date-parts") or [[]])[0]
            if not dp or not dp[0]: continue
            date = "%d-%02d-%02d" % (dp[0], dp[1] if len(dp) > 1 else 1, dp[2] if len(dp) > 2 else 1)
            au = [" ".join(filter(None, [a.get("given"), a.get("family")])) for a in it.get("author", [])]
            au = [a for a in au if a]
            jr = ((it.get("short-container-title") or [""])[0] or (it.get("container-title") or [""])[0])
            loc = it.get("article-number") or it.get("page") or ""
            ref = (jr + (" " + it["volume"] if it.get("volume") else "") + (", " + loc if loc else "")).strip()
            found.append({"title": title, "authors": (", ".join(au[:3]) + " et al.") if len(au) > 3 else ", ".join(au),
                          "journal": jr, "ref": ref, "date": date, "href": "https://doi.org/" + it["DOI"], "doi": it["DOI"]})
        time.sleep(1)
    found.sort(key=lambda p: p["date"], reverse=True)
    return found[:12]


def main():
    try:
        data = json.load(open(OUT))
    except Exception:
        data = {}
    data.setdefault("conferences", []); data.setdefault("positions", [])
    papers = data.setdefault("papers", {"aps": [], "aas": [], "other": [], "arxiv": []})
    ok = 0
    try:
        a = arxiv_papers()
        if a: papers["arxiv"] = a; ok += 1
    except Exception as e:
        print("arXiv failed:", e, file=sys.stderr)
    for key, issns in JOURNALS.items():
        try:
            j = crossref(issns)
            if j: papers[key] = j; ok += 1
        except Exception as e:
            print("Crossref %s failed: %s" % (key, e), file=sys.stderr)
    if not ok:
        print("all sources failed; leaving file unchanged", file=sys.stderr); sys.exit(1)
    data["updated"] = dt.datetime.utcnow().strftime("%Y-%m-%dT%H:%MZ")
    data["note"] = "Regenerated daily by .github/workflows/update-feeds.yml (scripts/update_feeds.py)."
    with open(OUT, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False); f.write("\n")
    print("updated; sources ok:", ok)


if __name__ == "__main__":
    main()
