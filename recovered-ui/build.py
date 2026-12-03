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


def checked_source(filename, suffixes):
    source = (ROOT / filename).resolve()
    if not source.is_relative_to(ROOT) or source.suffix not in suffixes:
        raise ValueError(f"Invalid component source: {filename}")
    return source


def split_stylesheet(css, section):
    before, after = (section[key].encode() for key in ("before", "after"))
    if css.count(before) != 1 or css.count(after) != 1:
        raise ValueError("Shared stylesheet section boundaries changed")
    start, end = css.index(before) + len(before), css.index(after)
    if end < start:
        raise ValueError("Shared stylesheet boundaries out of order")
    return css[:start], css[start:end], css[end:]


def stage_modules(assets, compile_vue, compile_sources):
    manifest = json.loads((UI / "manifest.json").read_text())
    edited = []
    compiled_vue = []
    compiled_typescript = []
    with tarfile.open(UI / "original-modules.tar.gz") as archive:
        for name, entry in manifest.items():
            if Path(name).name != name or not name.endswith(".js"):
                raise ValueError(f"Invalid module name {name!r}")
            original = archive.extractfile(name).read()
            if digest(original) != entry["deployed_sha256"]:
                raise ValueError(f"Baseline checksum mismatch for {name}")
            stylesheet = entry.get("stylesheet")
            section_edges = None
            if stylesheet:
                css_name = stylesheet["name"]
                if Path(css_name).name != css_name or not css_name.endswith(".css"):
                    raise ValueError(f"Invalid stylesheet name {css_name!r}")
                css = archive.extractfile(css_name).read()
                if digest(css) != stylesheet["deployed_sha256"]:
                    raise ValueError(f"Baseline checksum mismatch for {css_name}")
                if "section" in stylesheet:
                    section = stylesheet["section"]
                    prefix, _, suffix = split_stylesheet((assets / css_name).read_bytes(), section)
                    section_edges = prefix, suffix
                    _, css, _ = split_stylesheet(css, section)
                (assets / css_name).write_bytes(css)
            source_path = entry.get("vue_source") or entry.get("typescript_source")
            javascript = UI / "modules" / name
            if not source_path:
                content = javascript.read_bytes()
                changed = digest(content) != entry["editable_sha256"]
                (assets / name).write_bytes(content if changed else original)
                if changed:
                    edited.append(name)
                continue
            is_vue = "vue_source" in entry
            source = checked_source(source_path, (".vue",) if is_vue else (".ts",))
            force = compile_sources or (is_vue and compile_vue)
            source_changed = digest(source.read_bytes()) != entry["editable_sha256"]
            for dependency in entry.get("dependencies", entry.get("vue_dependencies", {})).values():
                local = checked_source(dependency["source"], (".vue", ".ts", ".svg", ".css"))
                if digest(local.read_bytes()) != dependency["sha256"]:
                    source_changed = True
            for filename, expected in entry.get("build_inputs", {}).items():
                config = checked_source(filename, (".js",))
                if digest(config.read_bytes()) != expected:
                    source_changed = True
            javascript_override = None
            if "javascript_sha256" in entry:
                content = javascript.read_bytes()
                if digest(content) != entry["javascript_sha256"]:
                    javascript_override = content
            if javascript_override is not None and (source_changed or force):
                raise ValueError(f"{name} has a JavaScript override and a source build requested; choose one source")
            if source_changed or javascript_override is not None:
                edited.append(name)
            if force or source_changed:
                subprocess.run(
                    ["node", "--no-warnings", str(UI / "compile-vue.cjs"), str(source), str(assets / name), json.dumps(entry)],
                    check=True,
                )
                compiled = compiled_vue if is_vue else compiled_typescript
                compiled.append(name)
            else:
                (assets / name).write_bytes(original if javascript_override is None else javascript_override)
            if section_edges is not None:
                path = assets / stylesheet["name"]
                generated = path.read_bytes().rstrip(b"\n")
                prefix, suffix = section_edges
                path.write_bytes(prefix + generated + suffix)
    return edited, compiled_vue, compiled_typescript


def replace_embedded_modules(staged):
    assets = EMBEDDED / "assets"
    updates = {}
    manifest = json.loads((UI / "manifest.json").read_text())
    stylesheets = [entry["stylesheet"]["name"] for entry in manifest.values() if "stylesheet" in entry]
    for name in [*manifest, *stylesheets]:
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
    parser.add_argument("--compile-sources", action="store_true", help="compile all recovered Vue and TypeScript entry modules")
    args = parser.parse_args()
    output = (args.output or ROOT / "build/recovered-ui").resolve()
    if not args.embed and (output == ROOT or output in ROOT.parents or output == EMBEDDED or EMBEDDED in output.parents):
        parser.error("Use a separate output directory, or select --embed for the Go frontend")
    with tempfile.TemporaryDirectory() as temporary:
        stage = Path(temporary) / "dist"
        shutil.copytree(EMBEDDED, stage)
        edited, compiled_vue, compiled_typescript = stage_modules(stage / "assets", args.compile_vue, args.compile_sources)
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
    print(json.dumps({"output": str(EMBEDDED if args.embed else output), "edited": edited, "compiled_vue": compiled_vue, "compiled_typescript": compiled_typescript, **json.loads(check.stdout)}, ensure_ascii=False))


if __name__ == "__main__":
    main()

