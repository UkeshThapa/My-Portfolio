"""Refresh public DOI metadata for the in-page publication reader."""
import json
import re
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote

import httpx

DATA = Path(__file__).resolve().parents[1] / "src/data/generated"
OUTPUT = DATA / "publication-details.json"


class ArticleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.keywords = []
        self.abstract = ""

    def handle_data(self, data):
        self.parts.append(data)

    def handle_starttag(self, tag, attrs):
        if tag in {"p", "jats:p", "br"}:
            self.parts.append(" ")
        if tag == "meta":
            attr = dict(attrs)
            name = (attr.get("name") or "").lower()
            value = attr.get("content") or ""
            if name in {"keywords", "citation_keywords", "dc.subject"}:
                self.keywords.extend(x.strip() for x in re.split("[;,]", value) if x.strip())
            if name == "citation_abstract":
                self.abstract = value


def refresh(paper):
    doi = paper["doi"]
    endpoint = "https://api.crossref.org/works/" + quote(doi, safe="/")
    record = dict(previous.get(doi, {}))
    with httpx.Client(timeout=20, follow_redirects=True) as client:
        try:
            bib = client.get(endpoint + "/transform/application/x-bibtex").raise_for_status().text.strip()
            if bib.startswith("@") and doi.lower() in bib.lower():
                record["bibtex"] = bib
        except httpx.HTTPError as error:
            print(doi, "BibTeX:", type(error).__name__)
        if not record.get("bibtex"):
            try:
                url = "https://citation.doi.org/format"
                bib = client.get(url, params={"doi": doi, "style": "bibtex"}).raise_for_status().text.strip()
                if bib.startswith("@") and doi.lower() in bib.lower():
                    record["bibtex"] = bib
            except httpx.HTTPError as error:
                print(doi, "DOI citation service:", type(error).__name__)
        try:
            work = client.get(endpoint).raise_for_status().json()["message"]
            if work["DOI"].lower() != doi.lower():
                raise ValueError("DOI mismatch")
            parser = ArticleText()
            parser.feed(work.get("abstract", ""))
            abstract = " ".join("".join(parser.parts).split())
            if abstract:
                record.update(abstract=abstract, abstractSource=endpoint)
        except httpx.HTTPError as error:
            print(doi, "Crossref metadata:", type(error).__name__)
        try:
            page = client.get("https://doi.org/" + quote(doi, safe="/")).raise_for_status()
            parser = ArticleText()
            parser.feed(page.text)
            if parser.keywords:
                record.update(keywords=list(dict.fromkeys(parser.keywords)), keywordSource=str(page.url))
            if parser.abstract:
                record.update(abstract=parser.abstract, abstractSource=str(page.url))
        except httpx.HTTPError as error:
            print(doi, "publisher metadata:", type(error).__name__)
        if not record.get("keywords") or not record.get("abstract"):
            try:
                url = "https://api.openalex.org/works/https://doi.org/" + quote(doi, safe="/")
                work = client.get(url).raise_for_status().json()
                if work.get("doi", "").lower() != "https://doi.org/" + doi.lower():
                    raise ValueError("DOI mismatch")
                index = work.get("abstract_inverted_index") or {}
                if index and not record.get("abstract"):
                    words = sorted((i, word) for word, positions in index.items() for i in positions)
                    record.update(abstract=" ".join(word for _, word in words), abstractSource=work["id"])
                keywords = [k["display_name"] for k in work.get("keywords", []) if k.get("display_name")]
                if keywords and not record.get("keywords"):
                    record.update(keywords=keywords, keywordSource=work["id"])
            except httpx.HTTPError as error:
                print(doi, "OpenAlex metadata:", type(error).__name__)
    return doi.lower(), record


if __name__ == "__main__":
    previous = json.loads(OUTPUT.read_text()) if OUTPUT.exists() else {}
    papers = json.loads((DATA / "publications.json").read_text())
    with ThreadPoolExecutor(max_workers=3) as pool:
        details = dict(pool.map(refresh, (p for p in papers if p.get("doi") and p.get("draft") is False)))
    OUTPUT.write_text(json.dumps(details, indent=2, ensure_ascii=False, sort_keys=True) + "\n")
