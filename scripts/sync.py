"""Produce a sanitized candidate snapshot. Accepted files are read-only inputs."""
import argparse
import json
import math
from urllib.parse import urlsplit
import os
import re
import sys
import tempfile
import time
from datetime import date, datetime, timezone
from pathlib import Path

import httpx
import yaml

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/data"


def read(path):
    return json.loads(path.read_text())


def request(client, url, optional=False):
    for attempt in range(3):
        try:
            response = client.get(url)
            if optional and response.status_code == 404:
                return {}
            if response.status_code == 429 or response.status_code >= 500:
                raise httpx.TransportError("Source temporarily unavailable")
            response.raise_for_status()
            return response.json()
        except httpx.TransportError:
            if attempt == 2:
                raise
            time.sleep(2**attempt)


def doi(value):
    return re.sub(r"^(?:https?://(?:dx\.)?doi\.org/|doi:\s*)", "", value.strip().lower())


def live(client, identity):
    if not re.fullmatch(r"\d{4}-\d{4}-\d{4}-\d{3}[\dX]", identity):
        raise ValueError("Invalid ORCID identifier")
    root = f"https://pub.orcid.org/v3.0/{identity}"
    papers, grants = [], []
    for group in request(client, root + "/works")["group"]:
        for summary in group["work-summary"]:
            code = str(summary["put-code"])
            work = request(client, root + "/work/" + code)
            ids = work["external-ids"]["external-id"]
            key = next((doi(i["external-id-value"]) for i in ids if i["external-id-type"] == "doi" and i.get("external-id-relationship") in ("self", None)), "")
            record = request(client, "https://api.crossref.org/works/" + key, True).get("message", {}) if key else {}
            authors = [{"name": a.get("name") or " ".join(filter(None,[a.get("given"), a.get("family")]))} for a in record.get("author", [])]
            if not authors:
                authors = [{"name": a["credit-name"]["value"]} for a in (work.get("contributors") or {}).get("contributor", []) if a.get("credit-name")]
            year = ((work.get("publication-date") or {}).get("year") or {}).get("value")
            parts = record.get("published", {}).get("date-parts", [[]])[0]
            papers.append(dict(source_id=code, doi=key or None, title=(record.get("title") or [work["title"]["title"]["value"]])[0], authors=authors, year=parts[0] if parts else int(year) if year else None, venue=(record.get("container-title") or [(work.get("journal-title") or {}).get("value")])[0]))
    for group in request(client, root + "/fundings")["group"]:
        for item in group["funding-summary"]:
            grants.append(str(item["put-code"]))
    return dict(papers=papers, funding=grants)


PAPER_FIELDS = "id slug title authors year venue doi published full_text code_url dataset_url summary contribution draft source_id".split()
GRANT_FIELDS = "id title funder award_year award_number role start_date end_date status_override public_amount currency project_slug paper_ids orcid_put_code title_url evidence_url draft".split()


def text_value(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("Expected nonempty text")
    return value.strip()


def checked(record, fields):
    clean = {k:v for k,v in record.items() if k in fields and v is not None}
    for key, value in list(clean.items()):
        if key in ("authors","paper_ids"):
            if not isinstance(value,list):
                raise ValueError("Expected a list")
            clean[key] = ([{k:text_value(a[k]) for k in ("name","orcid") if a.get(k)} for a in value] if key=="authors" else [text_value(v) for v in value])
            if key=="authors" and any("name" not in a for a in clean[key]):
                raise ValueError("Missing author name")
        elif key in ("year","award_year"):
            if type(value) is not int or not 1000 <= value <= 9999:
                raise ValueError("Invalid year")
        elif key in ("start_date", "end_date") and re.fullmatch(r"[0-9]{4}-(0[1-9]|1[0-2])", str(value)):
            clean[key] = str(value)
        elif key in ("start_date","end_date","published"):
            clean[key] = date.fromisoformat(str(value)).isoformat()
        elif key in ("full_text","code_url","dataset_url","title_url","evidence_url"):
            url = urlsplit(text_value(value))
            if url.scheme != "https" or not url.hostname or url.username or url.password or re.search(r"[\s\\]", value):
                raise ValueError("Invalid public URL")
        elif key=="draft":
            if not isinstance(value,bool):
                raise ValueError("Invalid draft flag")
        elif key=="public_amount":
            if type(value) not in (int,float) or not math.isfinite(value) or value<0 or not record.get("currency"):
                raise ValueError("Invalid public amount")
        else:
            clean[key] = text_value(value)
            if key in ("slug","project_slug") and not re.fullmatch("[a-z0-9]+(?:-[a-z0-9]+)*",value):
                raise ValueError("Invalid slug")
    for k in ("id","title"):
        text_value(clean.get(k))
    return clean


def reconcile(source, previous, manual, stamp):
    old, old_grants = previous
    if not source["papers"] and old:
        raise ValueError("Empty works response")
    papers, review = {}, []
    manual_papers, manual_grants = manual
    known = old + manual_papers
    suppressed = set()
    accepted = {p["id"]:p for p in old}
    for item in source["papers"] + manual_papers:
        key = doi(item.get("doi") or "")
        code = str(item.get("source_id") or "")
        matches = {p["id"] for p in [*known, *papers.values()] if p.get("id") and ((key and doi(p.get("doi") or "") == key) or (code and str(p.get("source_id")) == code) or item.get("id")==p["id"])}
        if len(matches) > 1:
            if item.get("draft"):
                suppressed.update(matches)
            for match in matches & accepted.keys():
                papers[match] = accepted[match]
            review.append("Ambiguous paper identifier")
            continue
        pid = next(iter(matches), item.get("id") or ("doi:" + key if key else "orcid:" + code))
        prior = next((p for p in old if p["id"] == pid), {})
        record = {**prior, **papers.get(pid, {}), **item, "id":pid}
        record["doi"] = doi(record.get("doi") or "") or None
        if record.get("draft"):
            suppressed.add(pid)
            continue
        if not record.get("title") or not record.get("authors") or pid == "orcid:":
            if pid in accepted:
                papers[pid] = accepted[pid]
            review.append("Incomplete work")
            continue
        if not key and any(p['title'].casefold()==record['title'].casefold() and p['id']!=pid for p in [*old,*papers.values()]):
            review.append("Ambiguous title match")
            continue
        record["slug"] = prior.get("slug") or record.get("slug") or re.sub("[^a-z0-9]+","-",pid.lower()).strip("-")
        record.setdefault("year", None)
        record.setdefault("venue", None)
        record["draft"] = False
        clean = checked(record,PAPER_FIELDS)
        for field in ("doi","venue","year"):
            clean.setdefault(field,None)
        papers[pid] = clean
    for pid in suppressed:
        papers.pop(pid,None)
    if set(p["id"] for p in old) - papers.keys() - suppressed:
        raise ValueError("Unexpected paper removal")
    if len(set(p["slug"] for p in papers.values())) != len(papers):
        raise ValueError("Duplicate slug")
    if not source["funding"] and any(g.get("orcid_put_code") for g in old_grants):
        raise ValueError("Empty funding response")
    grants = {}
    grant_keys = {}
    for g in manual_grants:
        if g.get("draft"):
            continue
        clean = checked(g,GRANT_FIELDS)
        clean.setdefault("draft",False)
        clean.setdefault("paper_ids",[])
        start, end = clean.get("start_date"), clean.get("end_date")
        if start and end and start[:len(end)] > end:
            raise ValueError("Invalid grant dates")
        if set(clean.get("paper_ids",[])) - papers.keys():
            raise ValueError("Unknown grant paper")
        identifiers = []
        if clean.get("orcid_put_code"):
            identifiers.append(("orcid",str(clean["orcid_put_code"])))
        if clean.get("award_number") and clean.get("funder"):
            identifiers.append(("award",clean["funder"].casefold(),str(clean["award_number"]).casefold()))
        matches = {grant_keys[k] for k in identifiers if k in grant_keys}
        if len(matches) > 1:
            raise ValueError("Conflicting funding identifiers")
        stable_id = next(iter(matches),clean["id"])
        if stable_id in grants and not matches:
            raise ValueError("Duplicate grant ID")
        grants[stable_id] = {**grants.get(stable_id, {}), **clean, "id":stable_id}
        grant_keys.update({k:stable_id for k in identifiers})
    if set(g["id"] for g in old_grants) - grants.keys():
        raise ValueError("Unexpected grant removal")
    for g in grants.values():
        for field in ("role","funder","award_year","start_date","end_date"):
            g.setdefault(field,None)
    approved_codes = {str(g.get("orcid_put_code")) for g in grants.values()}
    review.extend("Unreviewed funding " + str(code) for code in sorted(set(source["funding"]) - approved_codes))
    return {"publications":sorted(papers.values(),key=lambda p:p["id"]), "grants":sorted(grants.values(),key=lambda g:g["id"]), "meta":{"last_sync":stamp}, "review":{"pending":review,"new_papers":len(papers)-len(old),"new_grants":len(grants)-len(old_grants)}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixtures", type=Path)
    mode.add_argument("--live", action="store_true")
    parser.add_argument("--snapshot",type=Path)
    parser.add_argument("--output",type=Path,required=True)
    args = parser.parse_args()
    snapshot=args.snapshot or (None if args.fixtures else DATA/"generated")
    if args.output.resolve().is_relative_to(DATA.resolve()) or (snapshot and args.output.resolve()==snapshot.resolve()):
        raise ValueError("Use a separate candidate directory")
    if args.fixtures:
        source = read(args.fixtures/"source.json")
        stamp = source["timestamp"]
        edits = args.fixtures
    else:
        with httpx.Client(headers={"Accept":"application/json"}, timeout=15, follow_redirects=True) as client:
            source = live(client, os.environ["PORTFOLIO_ORCID"])
        stamp = datetime.now(timezone.utc).isoformat()
        edits = DATA
    previous = [read(snapshot/(name+".json")) for name in ("publications","grants")] if snapshot else [[],[]]
    manual = [yaml.safe_load((edits/(name+".yaml")).read_text()) or [] for name in ("publications","grants")]
    result = reconcile(source,previous,manual,stamp)
    args.output.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=args.output) as tmp:
        for name, data in result.items():
            (Path(tmp)/(name+".json")).write_text(json.dumps(data,indent=2,sort_keys=True)+"\n")
        for file in Path(tmp).iterdir():
            file.replace(args.output/file.name)
    print(f"Candidate: {len(result['publications'])} papers, {len(result['grants'])} grants, {len(result['review']['pending'])} pending review")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, httpx.HTTPError, yaml.YAMLError) as error:
        sys.exit("Import stopped before promotion: " + type(error).__name__)
