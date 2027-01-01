#!/usr/bin/env python3
"""Bulk-download Deck Twin component assets for all 228 catalogued models.

Run this on YOUR machine (normal internet + your signed-in account).
The sandbox that built the catalogue cannot reach decktwin.com
(egress proxy), and account tokens must never be pasted into chat.

Modes (select with flags; defaults: public assets):
  --public        No login needed: /r/<slug>.md, thumbnail .webp, OG .jpg
                  for every component in ../data/components.json.
                  Resumable (existing non-empty files are skipped),
                  concurrent, retries, and writes download-manifest.json
                  with sha256+bytes per file.
  --registry      With DECKTWIN_TOKEN (create at decktwin.com/account):
                  GET /r/<slug>.json (shadcn registry item incl. inlined
                  files) per component. Needs a licence for commercial use.
  --cli-add DIR   Install components with the official CLI using YOUR login:
                  `npx decktwin add <slugs...>` (batched) into DIR.
                  Run `npx decktwin login` once first.
  --glb-checklist Write GLB_DOWNLOAD_CHECKLIST.md: signed-in browser
                  download link per component (GLB/STEP/STL are generated
                  for the parameters you set while signed in; there is no
                  anonymous bulk GLB endpoint). With --open-browser, opens
                  each component page in your browser instead of writing the list.

Filters: --category <key> (repeatable), --slug <slug> (repeatable), --limit N.
Examples:
  python3 download_all_decktwin.py --public
  python3 download_all_decktwin.py --public --category valves --limit 2 --dry-run
  DECKTWIN_TOKEN=... python3 download_all_decktwin.py --registry
  python3 download_all_decktwin.py --glb-checklist
"""
import argparse
import concurrent.futures
import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.request
import webbrowser

BASE = "https://decktwin.com"
HERE = os.path.dirname(os.path.abspath(__file__))


def load_catalogue(path):
    with open(path) as fh:
        return json.load(fh)["components"]


def fetch(url, token=None):
    req = urllib.request.Request(url, headers={"User-Agent": "web3dviewer-catalog-downloader/1.0"})
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    with urllib.request.urlopen(req, timeout=60) as r:  # noqa: S310 - fixed https catalog URLs
        return r.read()


def download_one(job):
    url, dest, token = job
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        data = open(dest, "rb").read()
        return {"url": url, "local": dest, "status": "skipped-existing",
                "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
    last = None
    for attempt in range(3):
        try:
            data = fetch(url, token)
            os.makedirs(os.path.dirname(dest), exist_ok=True)
            with open(dest, "wb") as fh:
                fh.write(data)
            return {"url": url, "local": dest, "status": "downloaded",
                    "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
        except Exception as e:  # noqa: BLE001 - record and continue bulk run
            last = e
            time.sleep(1.5 * (attempt + 1))
    return {"url": url, "local": dest, "status": "failed", "error": str(last)}


def run_jobs(jobs, workers, out_manifest):
    results = []
    if not jobs:
        return results
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
        for i, rec in enumerate(ex.map(download_one, jobs), 1):
            results.append(rec)
            if i % 50 == 0 or rec["status"] == "failed":
                print(f"[{i}/{len(jobs)}] {rec['status']}: {rec['url']}", flush=True)
    os.makedirs(os.path.dirname(out_manifest) or ".", exist_ok=True)
    with open(out_manifest, "w") as fh:
        json.dump({"generated_unix": time.time(), "jobs": results}, fh, indent=1)
    ok = sum(r["status"] != "failed" for r in results)
    print(f"Done: {ok}/{len(results)} ok -> {out_manifest}")
    return results


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--catalogue", default=os.path.join(HERE, "..", "data", "components.json"))
    ap.add_argument("--out", default=os.path.join(HERE, "..", "downloads"),
                    help="download root (default: ../downloads next to tools/)")
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--category", action="append", default=[])
    ap.add_argument("--slug", action="append", default=[])
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--dry-run", action="store_true", help="list jobs, download nothing")
    ap.add_argument("--public", action="store_true", help="markdown + thumbnail + OG (default)")
    ap.add_argument("--registry", action="store_true", help="registry items /r/<slug>.json (needs DECKTWIN_TOKEN)")
    ap.add_argument("--token", default=os.environ.get("DECKTWIN_TOKEN"))
    ap.add_argument("--cli-add", metavar="DIR", help="also install via official CLI into DIR using your login")
    ap.add_argument("--glb-checklist", action="store_true", help="write signed-in GLB download checklist")
    ap.add_argument("--open-browser", action="store_true", help="with --glb-checklist: open each page in browser")
    args = ap.parse_args()

    comps = load_catalogue(args.catalogue)
    if args.category:
        comps = [c for c in comps if c["category"] in args.category]
    if args.slug:
        comps = [c for c in comps if c["slug"] in args.slug]
    if args.limit:
        comps = comps[: args.limit]
    print(f"{len(comps)} components selected")

    jobs = []
    if args.public or not (args.registry or args.cli_add or args.glb_checklist):
        for c in comps:
            d = os.path.join(args.out, "markdown")
            jobs.append((c["markdown"], os.path.join(d, c["slug"] + ".md"), None))
            jobs.append((c["thumbnail"], os.path.join(args.out, "thumbs", os.path.basename(c["thumbnail"])), None))
            jobs.append((c["og_image"], os.path.join(args.out, "og", c["slug"] + ".jpg"), None))
    if args.registry:
        if not args.token:
            print("ERROR: --registry needs DECKTWIN_TOKEN (create at decktwin.com/account) -- "
                  "keep it on your machine, do not paste it into chat.", file=sys.stderr)
            return 2
        for c in comps:
            jobs.append((c["registry_item"], os.path.join(args.out, "registry", c["slug"] + ".json"), args.token))

    if args.dry_run:
        for url, dest, _ in jobs:
            print(f"WOULD {url} -> {dest}")
        print(f"{len(jobs)} jobs (dry run)")
    elif jobs:
        run_jobs(jobs, args.workers, os.path.join(args.out, "download-manifest.json"))

    if args.cli_add:
        os.makedirs(args.cli_add, exist_ok=True)
        slugs = [c["slug"] for c in comps]
        for i in range(0, len(slugs), 20):
            batch = slugs[i:i + 20]
            print(f"decktwin add ({i + 1}-{i + len(batch)}/{len(slugs)}) ...", flush=True)
            if args.dry_run:
                print("npx -y decktwin add " + " ".join(batch) + f" --dir {args.cli_add}")
            else:
                env = {**os.environ, "DECKTWIN_TELEMETRY": "0"}
                subprocess.run(["npx", "-y", "decktwin", "add", *batch, "--dir", args.cli_add],
                               check=False, env=env)

    if args.glb_checklist:
        if args.open_browser:
            for c in comps:
                print(f"Opening {c['page']} - set parameters, choose GLB/STEP/STL, Download")
                webbrowser.open(c["page"])
        else:
            out = os.path.join(args.out, "GLB_DOWNLOAD_CHECKLIST.md")
            os.makedirs(os.path.dirname(out), exist_ok=True)
            with open(out, "w") as fh:
                fh.write("# Deck Twin GLB/STEP/STL — signed-in download checklist\n\n"
                         "Per component: open page while signed in, set parameters, "
                         "pick GLB (or STEP/STL), Download. Personal use; commercial needs licence.\n\n")
                for c in comps:
                    fh.write(f"- [{c['title']}]({c['page']}) — direct sign-in link: "
                             f"{BASE}/sign-up?next=%2Fcomponents%2F{c['slug']}\n")
            print(f"Wrote {out} ({len(comps)} components)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
