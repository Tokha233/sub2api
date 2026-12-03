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


def stage_modules(assets, compile_vue):
    manifest = json.loads((UI / "manifest.json").read_text())
    edited = []
    compiled_vue = []
    with tarfile.open(UI / "original-modules.tar.gz") as archive:
        for name, entry in manifest.items():
            if Path(name).name != name or not name.endswith(".js"):
                raise ValueError(f"Invalid module name {name!r}")
            original = archive.extractfile(name).read()
            if digest(original) != entry["deployed_sha256"]:
                raise ValueError(f"Baseline checksum mismatch for {name}")
            vue_path = entry.get("vue_source")
            source = (ROOT / vue_path).resolve() if vue_path else UI / "modules" / name
            if vue_path and (not source.is_relative_to(ROOT) or source.suffix != ".vue"):
                raise ValueError(f"Invalid component source for {name}")
            content = source.read_bytes()
            changed = digest(content) != entry["editable_sha256"]
            if changed:
                edited.append(name)
            if vue_path and (compile_vue or changed):
                subprocess.run(["node", "--no-warnings", str(UI / "compile-vue.cjs"), str(source), str(assets / name)], check=True)
                compiled_vue.append(name)
            else:
                (assets / name).write_bytes(content if changed else original)
    return edited, compiled_vue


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
    parser.add_argument("--compile-vue", action="store_true", help="compile every recovered Vue component, including unchanged sources")
    args = parser.parse_args()
    output = (args.output or ROOT / "build/recovered-ui").resolve()
    if not args.embed and (output == ROOT or output in ROOT.parents or output == EMBEDDED or EMBEDDED in output.parents):
        parser.error("Use a separate output directory, or select --embed for the Go frontend")
    with tempfile.TemporaryDirectory() as temporary:
        stage = Path(temporary) / "dist"
        shutil.copytree(EMBEDDED, stage)
        edited, compiled_vue = stage_modules(stage / "assets", args.compile_vue)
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
    print(json.dumps({"output": str(EMBEDDED if args.embed else output), "edited": edited, "compiled_vue": compiled_vue, **json.loads(check.stdout)}, ensure_ascii=False))


if __name__ == "__main__":
    main()

