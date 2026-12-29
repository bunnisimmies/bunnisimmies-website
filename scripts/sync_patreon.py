# ==================================================
# BUNNISIMMIES × AKANOVA
# PATREON API SYNCHRONIZATION
# ==================================================

import os
import sys
import json

from pathlib import Path
from datetime import datetime, timezone
from urllib.request import Request, urlopen
from urllib.parse import urlencode, urljoin, urlparse


API = "https://www.patreon.com/api/oauth2/v2"

TOKEN = os.environ.get("PATREON_ACCESS_TOKEN")

if not TOKEN:
    raise RuntimeError("Patreon access token is missing.")


# ==================================================
# PATREON API
# ==================================================

def fetch(endpoint, params=None):

    url = API + endpoint

    if params:
        url += "?" + urlencode(params)

    request = Request(
        url,
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Accept": "application/json",
            "User-Agent": "Bunnisimmies-Website"
        }
    )

    with urlopen(request, timeout=30) as response:
        return json.load(response)


# ==================================================
# DETECT CAMPAIGN
# ==================================================

campaigns = fetch("/campaigns").get("data", [])

if len(campaigns) != 1:
    raise RuntimeError(
        "Expected exactly one Patreon campaign."
    )

campaign_id = campaigns[0]["id"]


# ==================================================
# RETRIEVE PUBLIC POSTS
# ==================================================

posts = []

params = {
    "fields[post]": "title,url,published_at,is_public",
    "page[count]": 100
}

seen_cursors = set()

while True:

    result = fetch(
        f"/campaigns/{campaign_id}/posts",
        params
    )

    for item in result.get("data", []):

        attributes = item.get("attributes", {})

        if attributes.get("is_public") is not True:
            continue

        title = attributes.get("title")
        date = attributes.get("published_at")
        url = attributes.get("url")

        if not title or not date or not url:
            continue

        url = urljoin("https://www.patreon.com", url)
        parsed = urlparse(url)

        if (
            parsed.scheme != "https"
            or parsed.hostname not in (
                "www.patreon.com",
                "patreon.com"
            )
        ):
            continue

        published = datetime.fromisoformat(
            date.replace("Z", "+00:00")
        )

        if published > datetime.now(timezone.utc):
            continue

        posts.append({
            "id": item["id"],
            "title": title,
            "url": url,
            "published_at": date,
            "akanova": title.strip().upper().startswith(
                "AKANOVA"
            )
        })

    cursor = (
        result.get("meta", {})
        .get("pagination", {})
        .get("cursors", {})
        .get("next")
    )

    if not cursor or cursor in seen_cursors:
        break

    seen_cursors.add(cursor)
    params["page[cursor]"] = cursor


# ==================================================
# SORT NEWEST FIRST
# ==================================================

posts.sort(
    key=lambda post: datetime.fromisoformat(
        post["published_at"].replace("Z", "+00:00")
    ),
    reverse=True
)


# ==================================================
# SAVE WEBSITE DATA
# ==================================================

output = Path(
    sys.argv[1]
    if len(sys.argv) > 1
    else "data/patreon-posts.json"
)

output.parent.mkdir(
    parents=True,
    exist_ok=True
)

output.write_text(
    json.dumps(
        {
            "updated_at": datetime.now(
                timezone.utc
            ).isoformat(),
            "posts": posts
        },
        indent=4,
        ensure_ascii=False
    ),
    encoding="utf-8"
)

print(f"Successfully synchronized {len(posts)} public posts.")