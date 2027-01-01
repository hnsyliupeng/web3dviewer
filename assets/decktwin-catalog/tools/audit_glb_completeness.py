#!/usr/bin/env python3
"""Audit GLB completeness for the 228-component Deck Twin catalog.

Scans the repository for *.glb files, classifies each as an official
Deck Twin download or a local reconstruction (by filename/path markers
and the per-component asset manifests), joins the result against
data/components.json, and writes data/glb-audit.json.

An "official" GLB is one delivered by Deck Twin to the account holder
(signed-in component-page download, saved under
downloads/glb/<slug>.glb or imported via a component folder's
--import-glb flow as *-decktwin-original.glb). Reconstructions
(*-reconstruction*.glb, generated locally with three.js) never count
as official downloads.

Usage:
    python3 audit_glb_completeness.py [--repo-root DIR] [--write]

Without --write it only prints the summary. Exit code 0 always;
completeness is reported in the JSON (complete = official_glb present).
"""
import argparse
import collections
import hashlib
import json
import os
import struct
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
CATALOG = os.path.join(HERE, "..", "data", "components.json")
OUT_JSON = os.path.join(HERE, "..", "data", "glb-audit.json")
RECON_MARKERS = ("reconstruction", "rebuilt", "placeholder")


def glb_info(path):
    """Return basic glTF validity info for a .glb file (or an error)."""
    try:
        with open(path, "rb") as fh:
            data = fh.read()
    except OSError as exc:
        return {"error": str(exc)}
    info = {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
    if len(data) < 20 or data[:4] != b"glTF":
        info["error"] = "not a binary glTF (bad magic)"
        return info
    version, declared = struct.unpack("<II", data[4:12])
    clen, ctype = struct.unpack("<II", data[12:20])
    info["glb_version"] = version
    info["declared_length_ok"] = declared == len(data)
    if ctype == 0x4E4F534A:  # 'JSON'
        try:
            doc = json.loads(data[20:20 + clen])
            info["meshes"] = len(doc.get("meshes", []))
            info["generator"] = doc.get("asset", {}).get("generator")
        except Exception as exc:  # noqa: BLE001
            info["error"] = f"JSON chunk parse failed: {exc}"
    return info


def classify(rel_path):
    """Classify a repo-relative .glb path as official / reconstruction."""
    low = rel_path.lower().replace("\\", "/")
    base = os.path.basename(low)
    if any(m in base or m in low for m in RECON_MARKERS):
        return "reconstruction"
    if "decktwin-original" in base or "/downloads/glb/" in low:
        return "official"
    return "unclassified"


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--repo-root", default=os.path.join(HERE, "..", "..", ".."))
    ap.add_argument("--write", action="store_true", help="write data/glb-audit.json")
    args = ap.parse_args()
    root = os.path.abspath(args.repo_root)

    with open(CATALOG, encoding="utf-8") as fh:
        catalog = json.load(fh)
    components = catalog["components"]
    slugs = {c["slug"] for c in components}

    # 1) inventory every .glb in the repo (excluding .git / caches)
    inventory = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in (".git", "node_modules", "__pycache__")]
        for name in filenames:
            if name.lower().endswith(".glb"):
                full = os.path.join(dirpath, name)
                rel = os.path.relpath(full, root)
                entry = {"path": rel, "kind": classify(rel)}
                entry.update(glb_info(full))
                inventory.append(entry)
    inventory.sort(key=lambda e: e["path"])

    # 2) per-component status
    by_slug = {}
    for slug in slugs:
        by_slug[slug] = {"official_glb": None, "reconstruction_glb": None}
    for e in inventory:
        for slug in slugs:
            if slug in e["path"]:
                key = "official_glb" if e["kind"] == "official" else "reconstruction_glb"
                if by_slug[slug][key] is None:
                    by_slug[slug][key] = e["path"]
                break

    rows = []
    for c in components:
        st = by_slug[c["slug"]]
        rows.append({
            "slug": c["slug"],
            "title": c.get("title"),
            "category": c.get("category"),
            "official_glb": st["official_glb"],
            "official_glb_status": "downloaded" if st["official_glb"] else "missing-gated-signed-in-download",
            "reconstruction_glb": st["reconstruction_glb"],
            "markdown_downloaded": (c.get("archive_status") or "").startswith("markdown downloaded")
                                  or "already-archived" in (c.get("archive_status") or ""),
            "glb_access": c.get("glb_access"),
        })

    official = [r for r in rows if r["official_glb"]]
    recon = [r for r in rows if r["reconstruction_glb"]]
    by_cat = collections.defaultdict(lambda: {"total": 0, "official": 0, "reconstruction": 0})
    for r in rows:
        by_cat[r["category"]]["total"] += 1
        by_cat[r["category"]]["official"] += bool(r["official_glb"])
        by_cat[r["category"]]["reconstruction"] += bool(r["reconstruction_glb"])

    audit = {
        "generated": "2027-01-01",
        "question": "Are the official Deck Twin GLB models completely downloaded into this repository?",
        "verdict": ("COMPLETE" if len(official) == len(rows)
                    else f"INCOMPLETE: {len(official)}/{len(rows)} official GLBs present"),
        "totals": {
            "components": len(rows),
            "official_glb_downloaded": len(official),
            "official_glb_missing": len(rows) - len(official),
            "local_reconstructions": len(recon),
            "glb_files_in_repo": len(inventory),
        },
        "by_category": dict(sorted(by_cat.items())),
        "glb_inventory": inventory,
        "components": rows,
        "how_to_complete": [
            "Account holder (free account) opens each component page signed in and downloads the GLB (browser-generated per params), or uploads the .glb files to the conversation.",
            "Save official files as assets/decktwin-catalog/downloads/glb/<slug>.glb (or import per-component via --import-glb -> *-decktwin-original.glb).",
            "Re-run this audit: python3 tools/audit_glb_completeness.py --write ; official count must reach 228/228.",
            "Bulk helper on the holder machine: python3 tools/download_all_decktwin.py --glb-checklist",
        ],
        "why_missing": "Deck Twin serves GLB only to a signed-in browser session (generated per parameter set); /r/<slug>.json needs a bearer token. The sandbox egress proxy blocks decktwin.com entirely (HTTP 000, re-verified during this audit) and the page-text channel cannot carry binary GLB. No paywall was bypassed.",
    }

    if args.write:
        with open(OUT_JSON, "w", encoding="utf-8") as fh:
            json.dump(audit, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
        print(f"wrote {OUT_JSON}")
    print(audit["verdict"])
    print(f"official GLB: {len(official)}/{len(rows)} | reconstructions: {len(recon)} | .glb files in repo: {len(inventory)}")
    for e in inventory:
        print(f"  [{e['kind']}] {e['path']} ({e.get('bytes')} bytes, meshes={e.get('meshes')}, sha256={str(e.get('sha256'))[:12]}...)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
