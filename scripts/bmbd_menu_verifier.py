"""Strict, source-derived validation of the visible BMBD menu title and count."""
from html.parser import HTMLParser
import re


_COUNT_LINE = re.compile(
    r"\d+\s+(?:categories|catégories|categorías)\s*·\s*\d+\s+(?:products|produits|productos)",
    re.IGNORECASE,
)
_HIDDEN_STYLE = re.compile(
    r"(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden|content-visibility\s*:\s*hidden)"
    r"(?:\s*!important)?\s*(?:;|$)",
    re.IGNORECASE,
)
_VOID_TAGS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}
_HIDDEN_TAGS = {"script", "style", "template", "noscript"}
_HIDDEN_CLASSES = {
    "hidden", "invisible", "sr-only", "visually-hidden", "visuallyhidden",
    "d-none", "is-hidden",
}


class _MenuTextParser(HTMLParser):
    """Capture H1 and count paragraphs only in the first visible section under main."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self._stack = []
        self._first_section_seen = False
        self._capture = None
        self.headings = []
        self.paragraphs = []

    def handle_starttag(self, tag, attrs):
        if tag in _VOID_TAGS:
            return

        attrs = {key.lower(): (value or "") for key, value in attrs}
        parent = self._stack[-1] if self._stack else {
            "tag": "",
            "hidden": False,
            "in_first_section": False,
        }
        classes = set(attrs.get("class", "").lower().split())
        hidden = (
            parent["hidden"]
            or tag in _HIDDEN_TAGS
            or "hidden" in attrs
            or attrs.get("aria-hidden", "").strip().lower() == "true"
            or bool(_HIDDEN_STYLE.search(attrs.get("style", "")))
            or bool(classes & _HIDDEN_CLASSES)
        )
        in_first_section = parent["in_first_section"]
        if (
            tag == "section"
            and parent["tag"] == "main"
            and not hidden
            and not self._first_section_seen
        ):
            self._first_section_seen = True
            in_first_section = True

        self._stack.append({
            "tag": tag,
            "hidden": hidden,
            "in_first_section": in_first_section,
        })
        if tag in {"h1", "p"} and in_first_section and not hidden:
            if self._capture is not None:
                self._capture = None
            self._capture = {
                "depth": len(self._stack),
                "tag": tag,
                "parts": [],
            }

    def handle_endtag(self, tag):
        match_index = next(
            (i for i in range(len(self._stack) - 1, -1, -1)
             if self._stack[i]["tag"] == tag),
            None,
        )
        if match_index is None:
            return

        if (
            self._capture
            and self._capture["depth"] == match_index + 1
            and self._capture["tag"] == tag
        ):
            value = " ".join("".join(self._capture["parts"]).split())
            if tag == "h1":
                self.headings.append(value)
            elif tag == "p":
                self.paragraphs.append(value)
            self._capture = None
        elif self._capture and self._capture["depth"] >= match_index + 1:
            self._capture = None

        del self._stack[match_index:]

    def handle_data(self, data):
        if self._capture and self._stack and not self._stack[-1]["hidden"]:
            self._capture["parts"].append(data)


def menu_matches(html, expected):
    """Return true only for one exact H1/count pair in one visible main-section language."""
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
