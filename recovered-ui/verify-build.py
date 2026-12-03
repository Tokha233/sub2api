"""Check editable frontend builds against a deployed and a Vue-recompiled ELF."""

import argparse
import hashlib
import json
import mmap
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


def hashes(root):
    return {
        str(path.relative_to(root)): hashlib.sha256(path.read_bytes()).hexdigest()
        for path in sorted(root.rglob("*"))
        if path.is_file()
    }


def assemble(repo, *options):
    command = [sys.executable, str(repo / "recovered-ui/build.py"), "--embed", *options]
    return json.loads(subprocess.check_output(command, text=True))


def changed(left, right):
    assert left.keys() == right.keys(), "Resource inventory changed"
    return sorted(name for name in left if left[name] != right[name])


def verify_embedded(executable, root, names):
    with (
        executable.open("rb") as handle,
        mmap.mmap(handle.fileno(), 0, access=mmap.ACCESS_READ) as image,
    ):
        for name in names:
            assert image.find((root / name).read_bytes()) >= 0, (
                f"{name} missing from {executable.name}"
            )


def verify(repo, original_elf, compiled_elf, stage):
    original = repo / "backend/internal/web/dist"
    embedded = stage / "backend/internal/web/dist"
    shutil.copytree(original, embedded)
    ui = stage / "recovered-ui"
    shutil.copytree(repo / "recovered-ui", ui)
    manifest = json.loads((ui / "manifest.json").read_text())
    views = {
        name: entry["vue_source"]
        for name, entry in manifest.items()
        if "vue_source" in entry
    }
    public_files = [
        source for source in views.values() if source.startswith("frontend/")
    ]
    for filename in ["frontend/package.json", *public_files]:
        destination = stage / filename
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(repo / filename, destination)
    dependencies = repo / "frontend/node_modules"
    if dependencies.is_dir():
        (stage / "frontend/node_modules").symlink_to(
            dependencies, target_is_directory=True
        )

    baseline = hashes(original)
    normal = assemble(stage)
    assert (
        not normal["edited"]
        and not normal["compiled_vue"]
        and hashes(embedded) == baseline
    )
    forced = assemble(stage, "--compile-vue")
    compiled = hashes(embedded)
    compiled_names = changed(baseline, compiled)
    assert len(baseline) == 230 and forced["linked"] == 177
    assert compiled_names == sorted("assets/" + name for name in views)
    verify_embedded(original_elf, original, baseline)
    verify_embedded(compiled_elf, embedded, compiled)

    page = ui / "views/LogExportView.vue"
    initial = page.read_bytes()
    page.write_bytes(
        initial.replace(
            b'<section class="card',
            b'<section data-source-edit-proof="1" class="card',
            1,
        )
    )
    edit = assemble(stage)
    [name] = edit["edited"]
    assert name.startswith("LogExportView-") and edit["compiled_vue"] == [name]
    edited = hashes(embedded)
    assert changed(edited, baseline) == ["assets/" + name]
    assert "data-source-edit-proof" in (embedded / "assets" / name).read_text()

    page.write_text("<template><div></template>")
    invalid = subprocess.run(
        [sys.executable, str(ui / "build.py"), "--embed"],
        capture_output=True,
        check=False,
    )
    assert invalid.returncode != 0 and hashes(embedded) == edited
    page.write_bytes(initial)
    restored = assemble(stage)
    assert not restored["edited"] and hashes(embedded) == baseline
    return {
        "file_count": len(baseline),
        "linked": forced["linked"],
        "editable_modules": len(manifest),
        "vue_sources": views,
        "javascript_sources": len(manifest) - len(views),
        "forced_changed": compiled_names,
        "source_edit_automatically_compiled": name,
        "invalid_edit_preserved_last_embedded_bytes": True,
        "restore_identical_across_all_files": True,
        "both_embedded_distributions_verified": True,
        "forced_vue_sha256": {name: compiled[name] for name in compiled_names},
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for parameter in ("repo", "original_elf", "compiled_elf", "evidence"):
        parser.add_argument(parameter, type=Path)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as temporary:
        result = verify(
            args.repo.resolve(), args.original_elf, args.compiled_elf, Path(temporary)
        )
    args.evidence.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n")
    print(
        f"Verified {result['file_count']} files and {len(result['vue_sources'])} Vue components"
    )
