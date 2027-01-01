#!/usr/bin/env python3
"""Download the public assets of the Deck Twin "Knife gate valve" page.

Usage (run on a machine with normal internet access; the sandbox that
produced this archive cannot reach decktwin.com):

    python3 download_decktwin_assets.py [--out DIR] [--token TOKEN]

What is public (no account): the Markdown version, the preview thumbnail,
the OG image, the P&ID symbol SVG/DXF, and /r/index.json.
What needs YOUR account (this script never bypasses login or payment):
  * GLB download      -> free account at https://decktwin.com/sign-up
                         (personal use; $5 / 30-day "Model pass" for any size)
  * /r/knife-gate-valve.json (registry item with inlined source)
                      -> set DECKTWIN_TOKEN (create one at
                         https://decktwin.com/account) or pass --token
  * parametric source -> higher plans only (https://decktwin.com/contact)

Set DECKTWIN_TELEMETRY=0 if you use the decktwin CLI alongside this script.
Only download for personal use under Deck Twin's terms; do not redistribute
their model files. Facts (ports, dimensions, standards) are in ../data/.
"""
import argparse
import hashlib
import json
import os
import sys
import urllib.request

BASE = "https://decktwin.com"
SLUG = "knife-gate-valve"

PUBLIC_ASSETS = [
    (f"{BASE}/r/{SLUG}.md", f"../data/{SLUG}.md"),
    (f"{BASE}/thumbs/{SLUG}.webp", f"../images/{SLUG}.webp"),
    (f"{BASE}/og/components/{SLUG}.jpg", f"../images/{SLUG}-og.jpg"),
    (f"{BASE}/assets/{SLUG}-CR-9wcgS.svg", f"../images/{SLUG}-pid-decktwin.svg"),
    (f"{BASE}/symbols/library/valve-knife-gate.svg", "../images/valve-knife-gate-decktwin.svg"),
    (f"{BASE}/symbols/dxf/valve-knife-gate.dxf", "../images/valve-knife-gate-decktwin.dxf"),
]

GATED_INSTRUCTIONS = [
    "GLB (free account, personal use): sign up, then download from",
    f"  {BASE}/sign-up?next=%2Fcomponents%2F{SLUG}",
    "Registry item incl. source files (token required, higher plans for source):",
    f"  GET {BASE}/r/{SLUG}.json  with header Authorization: Bearer $DECKTWIN_TOKEN",
    "  Create a token at https://decktwin.com/account (npx decktwin login also works).",
]


def fetch(url, token=None):
    req = urllib.request.Request(url, headers={"User-Agent": "web3dviewer-asset-archive/1.0"})
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    with urllib.request.urlopen(req, timeout=60) as r:  # noqa: S310 - fixed https URLs above
        return r.read()


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--out", default=os.path.dirname(os.path.abspath(__file__)),
                    help="directory the ../data and ../images paths are resolved against (default: this script's folder)")
    ap.add_argument("--token", default=os.environ.get("DECKTWIN_TOKEN"),
                    help="Deck Twin account token for /r/knife-gate-valve.json (or env DECKTWIN_TOKEN)")
    ap.add_argument("--write-manifest", action="store_true",
                    help="record sha256/size of fetched files into ../data/asset-manifest.json")
    args = ap.parse_args()

    results = []
    for url, rel in PUBLIC_ASSETS:
        dest = os.path.normpath(os.path.join(args.out, rel))
        try:
            data = fetch(url)
        except Exception as e:  # noqa: BLE001 - report and continue with the rest
            print(f"FAIL {url} -> {dest}: {e}", file=sys.stderr)
            results.append({"url": url, "local": rel, "status": "failed", "error": str(e)})
            continue
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "wb") as fh:
            fh.write(data)
        rec = {"url": url, "local": os.path.relpath(dest, args.out), "status": "downloaded",
               "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
        results.append(rec)
        print(f"OK   {url} -> {rec['local']} ({len(data)} bytes, sha256 {rec['sha256'][:12]}...)")

    if args.token:
        url = f"{BASE}/r/{SLUG}.json"
        dest = os.path.join(args.out, "..", "data", f"{SLUG}-registry-item.json")
        try:
            data = fetch(url, token=args.token)
            with open(os.path.normpath(dest), "wb") as fh:
                fh.write(data)
            rec = {"url": url, "local": "../data/knife-gate-valve-registry-item.json",
                   "status": "downloaded (account token)", "bytes": len(data),
                   "sha256": hashlib.sha256(data).hexdigest()}
            results.append(rec)
            print(f"OK   {url} -> {rec['local']} ({len(data)} bytes)")
        except Exception as e:  # noqa: BLE001
            print(f"FAIL {url}: {e}", file=sys.stderr)
            results.append({"url": url, "status": "failed", "error": str(e)})
    else:
        print("\nSkipped token-gated registry item (no --token / DECKTWIN_TOKEN).")

    print("\nStill gated — do these yourself in a browser (personal use):")
    for line in GATED_INSTRUCTIONS:
        print(" ", line)

    if args.write_manifest:
        man_path = os.path.normpath(os.path.join(args.out, "..", "data", "asset-manifest.json"))
        with open(man_path) as fh:
            man = json.load(fh)
        by_url = {r["url"]: r for r in results if r["status"].startswith("downloaded")}
        for a in man["assets"]:
            if a["url"] in by_url:
                a.update({"status": "downloaded", "local": by_url[a["url"]]["local"],
                          "sha256": by_url[a["url"]]["sha256"], "bytes": by_url[a["url"]]["bytes"]})
        with open(man_path, "w") as fh:
            json.dump(man, fh, indent=2, ensure_ascii=False)
        print(f"\nUpdated {man_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
