"""Check generated portfolio pages, local assets and language links offline."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://dev-Chris06.github.io"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.references = []
        self.canonical = []
        self.languages = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            assert attrs["id"] not in self.ids, (self.path, "duplicate id", attrs["id"])
            self.ids.add(attrs["id"])
        for key in ("src", "href"):
            if key in attrs:
                self.references.append(attrs[key])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical.append(attrs["href"])
        if tag == "link" and attrs.get("rel") == "alternate":
            self.languages.add(attrs.get("hreflang"))
        if tag == "img":
            assert "alt" in attrs, (self.path, "missing image alt")


paths = [ROOT / name for name in ("index.html", "confidentialite.html", "certifications.html", "404.html")]
paths += list((ROOT / "projets").glob("*.html")) + list((ROOT / "en").rglob("*.html"))
pages = {}
for path in paths:
    page = Page(path.relative_to(ROOT))
    page.feed(path.read_text())
    pages[path.resolve()] = page
    if path.name != "404.html":
        assert len(page.canonical) == 1, (path, "canonical")
        assert page.languages == {"fr", "en", "x-default"}, (path, "language alternates")

for path, page in pages.items():
    for reference in page.references:
        url = urlsplit(reference)
        if url.scheme or url.netloc:
            continue
        target = ((ROOT if url.path.startswith("/") else path.parent) / unquote(url.path).lstrip("/")).resolve() if url.path else path
        if target.is_dir():
            target /= "index.html"
        assert target.exists(), (page.path, "missing local file", reference)
        if url.fragment and target.suffix == ".html":
            assert target in pages and unquote(url.fragment) in pages[target].ids, (page.path, "missing anchor", reference)

ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
urls = {node.text for node in ET.parse(ROOT / "sitemap.xml").findall("s:url/s:loc", ns)}
assert urls == {url for page in pages.values() for url in page.canonical}, "sitemap mismatch"
for directory in (ROOT / "projets", ROOT / "en/projects"):
    assert len(list(directory.glob("*.html"))) == 6, "project count"
    assert not (directory / "site-restaurant.html").exists(), "removed restaurant page"
print(f"OK: {len(pages)} pages, six projects in both languages, local links, images and sitemap.")
