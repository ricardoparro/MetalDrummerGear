"""Parse a bounded, fixed publisher feed. URLs are validated again by the parent."""

import json
import re
import sys
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from html import unescape


def read_feed(data):
    if len(data) > 3_000_000 or re.search(
        rb"<!DOCTYPE|<!ENTITY|\x00", data, re.IGNORECASE
    ):
        raise ValueError("Unsupported RSS")
    result = []
    for item in ET.fromstring(data).findall("./channel/item")[:250]:
        enclosure = item.find("enclosure")
        if enclosure is None:
            continue
        try:
            year = parsedate_to_datetime(item.findtext("pubDate")).year
        except (ValueError, TypeError):
            continue
        links = re.findall(
            r"""https://www\.premierguitar\.com/(?:videos/rig-rundowns?/|rig-rundown-)[\w-]+""",
            unescape(item.findtext("description", "")),
        )
        result.append(
            {
                "title": item.findtext("title", "")[:256],
                "year": year,
                "url": enclosure.get("url", ""),
                "pages": sorted(set(links)),
                "link": item.findtext("link", ""),
            }
        )
    return result


if __name__ == "__main__":
    json.dump(read_feed(sys.stdin.buffer.read(3_000_001)), sys.stdout)
