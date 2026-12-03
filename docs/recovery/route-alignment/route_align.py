"""Build a per-route alignment inventory: deployed omnixai ELF vs recovered source.

Usage: python3 route_align.py <deployed.json.gz> <stage.json.gz> <source-root> <output-dir>

Both inputs come from the runtime route inventory helper (active_route_inventory.py):
{"utc":..., "sha256":..., "routes": {"METHOD PATH": {"handler": "...", "handlers": N}, ...}}.
Entries keyed "unlisted-<sha>" are runtime symbols the inventory could not attach to a path.

Statuses:
  aligned               same normalized handler (closure numbering ignored) and same chain length
  chain_differs         same normalized handler name but comparison chain length differs
  missing_named         deployed route absent from the comparison build, named handler
  missing_closure       deployed route absent from the comparison build, closure handler
  unlisted_anonymous    deployed runtime entry without a resolvable method/path
"""
import gzip
import json
import re
import subprocess
import sys
from pathlib import Path


def load(path):
    return json.load(gzip.open(path, "rt", encoding="utf-8"))["routes"]


def norm(handler):
    return re.sub(r"\.func\d+(\.func\d+)*", "", handler)


def rg(args, cwd):
    return subprocess.run(["rg", *args], cwd=cwd, text=True, capture_output=True).stdout


def main():
    deployed_path, stage_path, source, outdir = sys.argv[1:5]
    source, outdir = Path(source), Path(outdir)
    outdir.mkdir(parents=True, exist_ok=True)
    deployed, stage = load(deployed_path), load(stage_path)
    dist = source / "backend/internal/web/dist/assets"
    js = sorted(dist.glob("*.js"))

    rows = []
    for key in sorted(deployed):
        entry = deployed[key]
        handler = entry["handler"]
        chain = entry["handlers"]
        if key.startswith("unlisted-"):
            rows.append(
                {
                    "status": "unlisted_shared" if key in stage else "unlisted_anonymous",
                    "method": "",
                    "path": key,
                    "deployed_handler": "(unlisted runtime entry)",
                    "stage": "absent",
                    "deployed_chain": chain,
                    "source_method": "",
                    "registered_at": "",
                    "frontend_refs": 0,
                }
            )
            continue
        method, _, path = key.partition(" ")
        if key in stage:
            same = norm(handler) == norm(stage[key]["handler"])
            same_chain = chain == stage[key]["handlers"]
            status = "aligned" if same and same_chain else ("chain_differs" if same else "handler_differs")
            rows.append(
                {
                    "status": status,
                    "method": method,
                    "path": path,
                    "deployed_handler": handler,
                    "stage": stage[key]["handler"],
                    "deployed_chain": chain,
                    "source_method": "",
                    "registered_at": "",
                    "frontend_refs": 0,
                }
            )
            continue

        name = handler.rsplit(".", 1)[-1].removesuffix("-fm")
        closure = bool(re.search(r"\.func\d+", handler))
        source_method = ""
        if name:
            hits = rg(["-n", "--no-heading", r"func \([^)]*\) " + re.escape(name) + r"\(", "backend", "--glob", "!**/*_test.go"], source).splitlines()
            if not hits:
                hits = rg(["-n", "--no-heading", re.escape(name), "backend", "--glob", "!**/*_test.go"], source).splitlines()
            source_method = f"{hits[0].split(':')[0]}:{hits[0].split(':')[1]}" if hits else ""
        static = [seg for seg in path.split("/") if seg and not seg.startswith(":")]
        needles = []
        if len(static) >= 2:
            needles.append("/".join(static[-2:]))
        if len(static) >= 3:
            needles.append("/".join(static[-3:]))
        if static and len(static[-1]) >= 8 and any(ch in static[-1] for ch in "-_"):
            needles.append(static[-1])
        registered_at = ""
        for needle in needles:
            found = rg(
                ["-n", '"' + needle + '"', "backend/internal/server/routes", "--glob", "!*_test.go"],
                source,
            ).splitlines()
            if found:
                file, line = found[0].split(":")[:2]
                registered_at = f"{file}:{line}"
                break
        frontend_refs = 0
        for needle in needles:
            if len(needle) < 8 and "/" not in needle:
                continue
            hits = subprocess.run(["rg", "-l", re.escape(needle), *[str(p) for p in js]], text=True, capture_output=True).stdout.splitlines()
            if hits:
                frontend_refs = len(hits)
                break
        rows.append(
            {
                "status": "missing_closure" if closure else "missing_named",
                "method": method,
                "path": path,
                "deployed_handler": handler,
                "stage": "absent",
                "deployed_chain": chain,
                "source_method": source_method,
                "registered_at": registered_at,
                "frontend_refs": frontend_refs,
            }
        )

    header = ["status", "method", "path", "deployed_handler", "stage", "deployed_chain", "source_method", "registered_at", "frontend_refs"]
    lines = ["\t".join(header)] + ["\t".join(str(r[key]) for key in header) for r in rows]
    (outdir / "路由对齐清单.tsv").write_text("\n".join(lines) + "\n")

    counts = {}
    for r in rows:
        counts[r["status"]] = counts.get(r["status"], 0) + 1
    missing = [r for r in rows if r["status"].startswith("missing")]
    summary = {
        "deployed_total": len(deployed),
        "stage_total": len(stage),
        "status": counts,
        "missing_with_source_method": sum(1 for r in missing if r["source_method"]),
        "missing_with_registration": sum(1 for r in missing if r["registered_at"]),
        "missing_with_frontend_refs": sum(1 for r in missing if r["frontend_refs"]),
    }
    (outdir / "路由对齐摘要.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(summary, ensure_ascii=False))


if __name__ == "__main__":
    main()
