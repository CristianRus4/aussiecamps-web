#!/usr/bin/env python3
"""Write the keyword map and the guide calendar in the shapes Amply reads.

Amply's website settings point at the two files this writes (`websites update --keyword-map
docs/growth/amply/keywords.json --content-calendar docs/growth/amply/calendar.json`), and its
`websites plans sync` reads them from the website's code folder (this checkout) every day and at
each weekly review. The repo stays the source of truth: edit docs/growth/keywords.csv or a guide's
publishAt, then run this and commit both files.

    python3 scripts/seo/amply_export.py

Shapes: keywords.json is { "rows": [...] } as `amply websites keywords ingest` takes it (keyword,
language, country, topic, intent, role, page, note and the dated readings); calendar.json is a list
of items as `amply websites schedule import` takes it (kind, title, day, url, keyword, language,
state, note).
"""
import csv
import glob
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "docs", "growth", "amply")
ORIGIN = "https://" + open(os.path.join(ROOT, "CNAME")).read().strip() if os.path.exists(os.path.join(ROOT, "CNAME")) else "https://aussiecamps.app"
# The calendar was first loaded into Amply on this day; guides dated earlier are already live.
CALENDAR_FROM = "2026-12-15"
NUMBERS = ("position", "impressions", "clicks", "volume", "difficulty", "cpc")


def paused_after():
    """The day publishing was paused (PUBLISHING_PAUSED_AFTER in lib/publish.ts), or None."""
    with open(os.path.join(ROOT, "lib", "publish.ts"), encoding="utf-8") as f:
        m = re.search(r'PUBLISHING_PAUSED_AFTER[^=]*=\s*"(\d{4}-\d{2}-\d{2})"', f.read())
    return m.group(1) if m else None


def keyword_rows():
    """docs/growth/keywords.csv as it is: the keyword map's targets plus the watched searches, with readings."""
    rows = []
    with open(os.path.join(ROOT, "docs", "growth", "keywords.csv"), newline="", encoding="utf-8") as f:
        for x in csv.DictReader(f):
            row = {"keyword": x["keyword"].strip().lower(), "language": x.get("language", ""), "country": x.get("country", "")}
            for key in ("topic", "intent", "role", "page", "note", "evidence", "day"):
                if x.get(key):
                    row[key] = x[key][:300] if key == "note" else x[key]
            for key in NUMBERS:
                if x.get(key):
                    row[key] = float(x[key]) if "." in x[key] else int(x[key])
            rows.append(row)
    return rows


def owners():
    """The target keyword each page owns, from the keyword map, by path."""
    out = {}
    for row in keyword_rows():
        if row.get("role") == "target" and row.get("page"):
            out.setdefault(row["page"].replace(ORIGIN, ""), row["keyword"])
    return out


def calendar_items():
    """Every guide with a publishAt from CALENDAR_FROM on: written and committed, it goes live by itself that morning."""
    by_path = owners()
    paused = paused_after()
    items = []
    for path in glob.glob(os.path.join(ROOT, "lib", "**", "*.ts"), recursive=True):
        text = open(path, encoding="utf-8").read()
        for m in re.finditer(r'publishAt:\s*"(\d{4}-\d{2}-\d{2})"', text):
            day = m.group(1)
            if day < CALENDAR_FROM:
                continue
            # The guide's object: its slug is the last one before publishAt; its title the first after that slug.
            slugs = list(re.finditer(r'slug:\s*"([^"]+)"', text[:m.start()]))
            if not slugs or m.start() - slugs[-1].start() > 2000:
                continue
            slug = slugs[-1].group(1)
            title = re.search(r'title:\s*"((?:[^"\\]|\\.)*)"', text[slugs[-1].end():slugs[-1].end() + 3000])
            title = title.group(1).replace('\\"', '"') if title else None
            page = f"/guides/{slug}/"
            on_hold = f"ON HOLD: publishing is paused since {paused}, so this guide does not open on its date. Do not publish it or request indexing. " if paused and day > paused else ""
            items.append({
                "kind": "write",
                "title": title or slug.replace("-", " "),
                "day": day,
                "url": ORIGIN + page,
                "keyword": by_path.get(page, ""),
                "language": "en",
                "state": "ready",
                "note": on_hold + f"Written and committed; goes live by its publishAt date ({os.path.relpath(path, ROOT)}) in the 07:15 NZ build, with every live translation. docs/growth/publish-schedule.md is the calendar.",
            })
    return sorted(items, key=lambda i: (i["day"], i["url"]))


def write(name, data):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    k = keyword_rows()
    c = calendar_items()
    write("keywords.json", {"rows": k})
    write("calendar.json", c)
    print(f"keywords {len(k)}, calendar {len(c)} ({c[0]['day'] if c else '-'} to {c[-1]['day'] if c else '-'})")
