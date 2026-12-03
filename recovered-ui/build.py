"""Assemble the deployed frontend with local edits to the recovered business modules."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile

UI = Path(__file__).resolve().parent
ROOT = UI.parent
EMBEDDED = ROOT / "backend/internal/web/dist"


def digest(content):
    return hashlib.sha256(content).hexdigest()


def stage_modules(assets):
    manifest = json.loads((UI / "manifest.json").read_text())
    edited = []
    with tarfile.open(UI / "original-modules.tar.gz") as archive:
        for name, entry in manifest.items():
            if Path(name).name != name or not name.endswith(".js"):
                raise ValueError(f"Invalid module name {name!r}")
            original = archive.extractfile(name).read()
            if digest(original) != entry["deployed_sha256"]:
                raise ValueError(f"Baseline checksum mismatch for {name}")
            source = (UI / "modules" / name).read_bytes()
            if digest(source) == entry["editable_sha256"]:
                (assets / name).write_bytes(original)
            else:
                (assets / name).write_bytes(source)
                edited.append(name)
    return edited


def replace_embedded_modules(staged):
    assets = EMBEDDED / "assets"
    updates = {}
    for name in json.loads((UI / "manifest.json").read_text()):
        before = (assets / name).read_bytes()
        after = (staged / name).read_bytes()
        if before != after:
            updates[name] = (before, after)
    installed = []
    with tempfile.TemporaryDirectory(dir=assets.parent) as temporary:
        work = Path(temporary)
        for name, (before, after) in updates.items():
            (work / name).write_bytes(after)
            (work / (name + ".previous")).write_bytes(before)
        try:
            for name in updates:
                os.replace(work / name, assets / name)
                installed.append(name)
        except BaseException:
            for name in reversed(installed):
                os.replace(work / (name + ".previous"), assets / name)
            raise


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--output", type=Path, help="directory for the complete assembled web release")
    mode.add_argument("--embed", action="store_true", help="apply checked changes to the Go embed directory")
    args = parser.parse_args()
    output = (args.output or ROOT / "build/recovered-ui").resolve()
    if not args.embed and (output == ROOT or output in ROOT.parents or output == EMBEDDED or EMBEDDED in output.parents):
        parser.error("Use a separate output directory, or select --embed for the Go frontend")
    with tempfile.TemporaryDirectory() as temporary:
        stage = Path(temporary) / "dist"
        shutil.copytree(EMBEDDED, stage)
        edited = stage_modules(stage / "assets")
        check = subprocess.run(
            ["node", "--no-warnings", "--experimental-vm-modules", str(UI / "check-es-modules.cjs"), str(stage / "assets")],
            check=False, capture_output=True, text=True,
        )
        if check.returncode:
            raise SystemExit(check.stderr.strip() or "ES module linking failed")
        if args.embed:
            replace_embedded_modules(stage / "assets")
        else:
            shutil.copytree(stage, output, dirs_exist_ok=True)
    print(json.dumps({"output": str(EMBEDDED if args.embed else output), "edited": edited, **json.loads(check.stdout)}, ensure_ascii=False))


if __name__ == "__main__":
    main()

