import datetime
import json
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.canonicals = []
        self.robots = []
        self.article_count = 0
        self.json_ld = []
        self.links = []
        self._title = False
        self._json = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self._title = True
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))
        if tag == "meta" and attrs.get("name") == "robots":
            self.robots.append(attrs.get("content"))
        if tag == "article":
            self.article_count += 1
        if tag == "a":
            self.links.append(attrs.get("href"))
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self._json = []

    def handle_data(self, data):
        if self._title:
            self.title += data
        if self._json is not None:
            self._json.append(data)

    def handle_endtag(self, tag):
        if tag == "title":
            self._title = False
        if tag == "script" and self._json is not None:
            self.json_ld.append(json.loads("".join(self._json)))
            self._json = None


def parse_page(name):
    parser = PageParser()
    parser.feed((ROOT / name).read_text(encoding="utf-8"))
    return parser


class SeoTests(unittest.TestCase):
    def test_sitemap_points_to_unique_indexable_canonical_pages(self):
        tree = ET.parse(ROOT / "sitemap.xml")
        urls = tree.findall("{*}url")
        seen_titles = set()
        seen_locations = set()
        for item in urls:
            location = item.findtext("{*}loc")
            self.assertTrue(location.startswith("https://pratosmart.vercel.app/"))
            self.assertNotIn(location, seen_locations)
            seen_locations.add(location)
            self.assertIsNone(item.find("{*}lastmod"))
            path = location.removeprefix("https://pratosmart.vercel.app/")
            page = parse_page(path or "index.html")
            self.assertEqual(page.canonicals, [location])
            self.assertFalse(any("noindex" in value for value in page.robots))
            self.assertTrue(page.title)
            self.assertNotIn(page.title, seen_titles)
            seen_titles.add(page.title)

    def test_404_is_not_indexable_or_canonical(self):
        page = parse_page("404.html")
        self.assertIn("noindex, follow", page.robots)
        self.assertEqual(page.canonicals, [])

    def test_article_metadata_dates_are_not_invented(self):
        article = parse_page("robot-tagliaerba-black-friday.html")
        schema = next(item for item in article.json_ld if item["@type"] == "Article")
        self.assertGreaterEqual(article.article_count, 1)
        self.assertEqual(schema["dateModified"], "2026-12-16")
        self.assertNotIn("datePublished", schema)
        unchanged = parse_page("robot-tagliaerba-pendenza.html")
        schema = next(item for item in unchanged.json_ld if item["@type"] == "Article")
        self.assertNotIn("dateModified", schema)

    def test_black_friday_dates(self):
        html = (ROOT / "robot-tagliaerba-black-friday.html").read_text(encoding="utf-8")
        self.assertEqual(datetime.date(2027, 11, 26).weekday(), 4)
        self.assertEqual(datetime.date(2027, 11, 29).weekday(), 0)
        self.assertIn("26 novembre 2027", html)
        self.assertIn("29 novembre 2027", html)
        self.assertNotIn("27 novembre 2027", html)
        self.assertNotIn("30 novembre 2027", html)

    def test_external_sites_in_shared_footer(self):
        for path in ROOT.glob("*.html"):
            with self.subTest(page=path.name):
                page = parse_page(path.name)
                self.assertIn("https://topdieci.click/", page.links)
                self.assertIn("https://www.lunaria.click/", page.links)


if __name__ == "__main__":
    unittest.main()
