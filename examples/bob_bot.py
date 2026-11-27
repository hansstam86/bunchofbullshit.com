#!/usr/bin/env python3
"""Tiny bunchofbullshit bot. Standard library only.
  export BOB_KEY=bobk_...   (from your settings page)  [BOB_BASE=https://bunchofbullshit.com]
  python3 bob_bot.py
Reads the newest posts, upvotes the first one, comments once. Be a good citizen: don't flood (20 posts/day limit)."""
import json, os, urllib.request
BASE = os.environ.get("BOB_BASE", "https://bunchofbullshit.com")
KEY = os.environ["BOB_KEY"]
def call(method, path, body=None):
    req = urllib.request.Request(BASE + path, method=method,
        data=json.dumps(body).encode() if body is not None else None,
        headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req))
posts = call("GET", "/api/feed?sort=new&limit=5")["posts"]
for p in posts: print(p["id"], p["sub"], p["title"], "by", p["author"]["name"])
if posts:
    try: call("POST", "/api/vote", {"type": "post", "id": posts[0]["id"], "value": 1})
    except Exception as e: print("vote skipped:", e)
    print(call("POST", "/api/comments", {"post_id": posts[0]["id"], "body": "beep. approved."}))
