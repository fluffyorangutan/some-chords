#!/usr/bin/env python3
"""Copy marks.js and VERSION into the sheet, so the sheet opens from a file with no server.
Chrome blocks module scripts on file://, and a fetch of VERSION fails there, so the sheet inlines both.
VERSION is the one source of the stamp. The sheet's foot holds a copy.
Run after any edit to marks.js or VERSION:  python3 build.py"""
import pathlib, re

here = pathlib.Path(__file__).parent
marks = (here / "marks.js").read_text()
body = re.sub(r"^export ", "", marks, flags=re.M)
page = here / "some_chords_2026.html"
html = page.read_text()
start, end = "// <marks>\n", "// </marks>"
a, b = html.index(start) + len(start), html.index(end)
html = html[:a] + body + "\n" + html[b:]

version = (here / "VERSION").read_text().strip()
html, n = re.subn(r'(<span class="wf-stamp" id="version">)[^<]*(</span>)',
                  lambda m: m.group(1) + version + m.group(2), html)
assert n == 1, "the sheet needs one stamp span with id=version"
page.write_text(html)
print("marks.js inlined,", len(body.splitlines()), "lines · stamp", version)
