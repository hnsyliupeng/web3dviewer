#!/usr/bin/env python3
"""Regenerate downloads/download-manifest.json + catalog archive_status
+ README progress line from the markdown files present in
downloads/markdown/, then re-run the GLB completeness audit.
Run after each batch of downloaded /r/<slug>.md files."""
import collections
import hashlib
import json
import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
BASE = HERE.parent
MD_DIR = BASE / "downloads" / "markdown"

files = sorted(MD_DIR.glob("*.md"))
cat = json.loads((BASE / "data" / "components.json").read_text(encoding="utf-8"))
slug2cat = {c["slug"]: c["category"] for c in cat["components"]}
done_cats = collections.Counter(slug2cat.get(f.stem) for f in files)
tot_cats = collections.Counter(c["category"] for c in cat["components"])
remaining = {k: tot_cats[k] - done_cats.get(k, 0) for k in sorted(tot_cats)
             if tot_cats[k] - done_cats.get(k, 0) > 0}
complete = [k for k in sorted(tot_cats) if done_cats.get(k, 0) == tot_cats[k]]

progress = (f"{len(files)}/228 markdown files downloaded. Remaining by category: "
            + ", ".join(f"{k} {v}" for k, v in remaining.items())
            + ". Official GLB: see ../GLB-AUDIT.md (0/228 until holder downloads signed-in).")
manifest = {
    "generated": "2027-01-01",
    "method": ("Official /r/<slug>.md retrieved via the page-text fetch channel "
               "(sandbox egress proxy blocks direct downloads to decktwin.com; see "
               "tools/download_all_decktwin.py for holder-machine bulk transfer incl. binaries). "
               "knife-gate-valve.md and subsea-tree.md copied from their already-archived "
               "component folders (same retrieval)."),
    "progress": progress,
    "files": [],
}
for f in files:
    data = f.read_bytes()
    manifest["files"].append({
        "slug": f.stem, "category": slug2cat.get(f.stem),
        "url": f"https://decktwin.com/r/{f.stem}.md",
        "local": f"assets/decktwin-catalog/downloads/markdown/{f.name}",
        "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(),
    })
(BASE / "downloads" / "download-manifest.json").write_text(
    json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

done = {f.stem for f in files}
for c in cat["components"]:
    if c["slug"] in done and c["slug"] not in ("knife-gate-valve", "subsea-tree"):
        c["archive_status"] = ("markdown downloaded (downloads/markdown/, via text channel "
                               "2027-01-01); GLB gated signed-in")
(BASE / "data" / "components.json").write_text(
    json.dumps(cat, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

done_str = "、".join(f"{k} {tot_cats[k]}/{tot_cats[k]}" for k in complete)
readme = BASE / "README.md"
s = readme.read_text(encoding="utf-8")
add = (f"- 进度更新 2027-01-01：已下载 Markdown **{len(files)}/228**（完整分类：{done_str}，"
       f"另含已建档的 subsea-tree）；剩余分类："
       + "、".join(f"{k} {v}" for k, v in remaining.items())
       + "——继续逐批下或在本机 `--public` 一次取齐。\n")
s = re.sub(r"- 进度更新 2027-01-01：已下载 Markdown[^\n]*\n", "", s)
s = s.replace("- 已完整建档的组件：", add + "- 已完整建档的组件：")
readme.write_text(s, encoding="utf-8")

print("files", len(files), "bytes", sum(f["bytes"] for f in manifest["files"]))
print("remaining", remaining)
subprocess.run([sys.executable, str(HERE / "audit_glb_completeness.py"), "--write"], check=False)
