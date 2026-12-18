#!/usr/bin/env python3
"""Store Google's KR RSS entries as provided, not an all-search/day ranking."""
import argparse
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.request import urlopen
import xml.etree.ElementTree as ET

URL = "https://trends.google.com/trending/rss?geo=KR"
SITE = "https://trends.google.com/trending?geo=KR&hl=ko"
LIMIT = 512_000
KST = timezone(timedelta(hours=9))
NS = "{https://trends.google.com/trending/rss}"

def collect(source, observed):
    if len(source) > LIMIT or re.search(br"<!DOCTYPE|<!ENTITY", source, re.I):
        raise ValueError("Unexpected feed payload size or markup")
    root = ET.fromstring(source)
    if root.tag != "rss" or root.find("channel") is None:
        raise ValueError("Expected RSS channel")
    entries, seen = [], set()
    for item in root.findall("./channel/item"):
        term = " ".join((item.findtext("title") or "").split())
        key = term.casefold()
        if not term or len(term) > 180 or key in seen:
            continue
        raw = (item.findtext(NS + "approx_traffic") or "").strip().replace(",", "")
        traffic = raw if re.fullmatch(r"\d{1,9}\+", raw) else None
        try:
            published = parsedate_to_datetime(item.findtext("pubDate") or "")
            if published.tzinfo is None:
                published = None
        except (ValueError, TypeError, OverflowError):
            published = None
        if published and published > observed + timedelta(hours=1):
            raise ValueError("Feed item publication date is implausibly in the future")
        entries.append({"term": term, "volume": traffic, "publishedAt": published.isoformat() if published else None})
        seen.add(key)
        if len(entries) == 20:
            break
    if not entries or not any(x["volume"] for x in entries):
        raise ValueError("Feed has no usable traffic data")
    known = [datetime.fromisoformat(x["publishedAt"]) for x in entries if x["publishedAt"]]
    if not known or max(known) < observed - timedelta(hours=36):
        raise ValueError("No reasonably recent dated RSS entry")
    return {"source": URL, "webSource": SITE, "collectedAt": observed.isoformat(), "region": "대한민국",
            "periodLabel": "RSS 최근 항목 · 집계 기간 미공개", "orderLabel": "Google RSS 제공 순",
            "entries": entries}

def write(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)

def run(directory, fixture=None):
    now = datetime.now(timezone.utc).replace(microsecond=0)
    try:
        if fixture:
            data = fixture.read_bytes()
        else:
            with urlopen(URL, timeout=14) as feed:
                data = feed.read(LIMIT + 1)
        snapshot = collect(data, now)
        day = now.astimezone(KST).date().isoformat()
        write(directory / f"rss-{day}.json", snapshot)
        write(directory / "current.json", snapshot)
        write(directory / "status.json", {"checkedAt": now.isoformat(), "ok": True})
        print(f"Google KR RSS: {len(snapshot['entries'])} entries at {now.astimezone(KST).isoformat()}")
        return 0
    except (OSError, ET.ParseError, ValueError) as exc:
        write(directory / "status.json", {"checkedAt": now.isoformat(), "ok": False})
        print(f"Google KR RSS unavailable; last known good snapshot kept ({type(exc).__name__}).", file=sys.stderr)
        return 1

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, default=Path("src/data/trend-chart"))
    parser.add_argument("--fixture", type=Path, help="Local XML to test parsing; never used by the scheduler.")
    args = parser.parse_args()
    raise SystemExit(run(args.out, args.fixture))
