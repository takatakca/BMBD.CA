"""Strict, source-derived validation of the visible BMBD menu title and count."""
from html.parser import HTMLParser
import re


_COUNT_LINE = re.compile(
    r"\d+\s+(?:categories|catégories|categorías)\s*·\s*\d+\s+(?:products|produits|productos)",
    re.IGNORECASE,
)


class _MenuTextParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self._active_tag = None
        self._parts = []
        self.headings = []
        self.paragraphs = []

    def handle_starttag(self, tag, attrs):
        if tag in {"h1", "p"}:
            if self._active_tag is not None:
                self._finish()
            self._active_tag = tag
            self._parts = []

    def handle_data(self, data):
        if self._active_tag is not None:
            self._parts.append(data)

    def handle_endtag(self, tag):
        if tag == self._active_tag:
            self._finish()

    def _finish(self):
        value = " ".join("".join(self._parts).split())
        if self._active_tag == "h1":
            self.headings.append(value)
        elif self._active_tag == "p":
            self.paragraphs.append(value)
        self._active_tag = None
        self._parts = []


def menu_matches(html, expected):
    """Return true only for one exact H1/count pair in one supported language."""
    if not isinstance(html, str) or not isinstance(expected, dict):
        return False
    variants = expected.get("variants")
    if not isinstance(variants, list) or not variants:
        return False

    parser = _MenuTextParser()
    parser.feed(html)
    parser.close()

    if len(parser.headings) != 1:
        return False
    count_lines = [value for value in parser.paragraphs if _COUNT_LINE.fullmatch(value)]
    if len(count_lines) != 1:
        return False

    expected_pairs = set()
    for variant in variants:
        if not isinstance(variant, dict):
            continue
        heading = variant.get("heading")
        count = variant.get("count")
        if isinstance(heading, str) and isinstance(count, str):
            expected_pairs.add((heading, count))

    return (parser.headings[0], count_lines[0]) in expected_pairs
