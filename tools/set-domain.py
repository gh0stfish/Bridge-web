#!/usr/bin/env python3
"""Point Bridge at a new web address in one step.

Usage (from the project folder):
    python3 tools/set-domain.py https://www.yourdomain.com

It finds the current address in index.html (the canonical link) and replaces
it everywhere it appears: page headers, share previews, sitemap.xml,
robots.txt and 404.html. Run it once after the domain works, then publish.
Everything else on the site uses relative links, so nothing else needs to change.
"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 2 or not re.match(r"^https://[a-z0-9.-]+\.[a-z]{2,}(/.*)?$", sys.argv[1], re.I):
    sys.exit("Usage: python3 tools/set-domain.py https://www.yourdomain.com")
new = sys.argv[1].rstrip("/") + "/"
m = re.search(r'<link rel="canonical" href="([^"]+)"', (root / "index.html").read_text(encoding="utf-8"))
if not m:
    sys.exit("Couldn't find the current address in index.html")
old = m.group(1)
if old == new:
    sys.exit(f"Already set to {new}")
changed = []
for path in list(root.glob("*.html")) + [root / "sitemap.xml", root / "robots.txt"]:
    text = path.read_text(encoding="utf-8")
    if old in text:
        path.write_text(text.replace(old, new), encoding="utf-8")
        changed.append(path.name)
print(f"{old} -> {new}")
print("Updated: " + ", ".join(changed))
