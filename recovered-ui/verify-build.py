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
    typescripts = {name: entry["typescript_source"] for name, entry in manifest.items() if "typescript_source" in entry}
    public_files = [
        source for source in views.values() if source.startswith("frontend/")
    ]
    nested = {
        item["source"]
        for entry in manifest.values()
        for item in entry.get("dependencies", entry.get("vue_dependencies", {})).values()
    }
    build_inputs = {path for entry in manifest.values() for path in entry.get("build_inputs", {})}
    for filename in ["frontend/package.json", *public_files, *sorted(nested | build_inputs)]:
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
        and not normal["compiled_vue"] and not normal["compiled_typescript"]
        and hashes(embedded) == baseline
    )
    vue_only = assemble(stage, "--compile-vue")
    assert vue_only["compiled_vue"] == sorted(views) and not vue_only["compiled_typescript"]
    vue_baseline = hashes(embedded)
    assert changed(baseline, vue_baseline) == sorted("assets/" + name for name in views)
    forced = assemble(stage, "--compile-sources")
    assert forced["compiled_typescript"] == sorted(typescripts) and forced["compiled_vue"] == sorted(views)
    compiled = hashes(embedded)
    compiled_names = changed(baseline, compiled)
    assert len(baseline) == 230 and forced["linked"] == 177
    stylesheets = [entry["stylesheet"]["name"] for entry in manifest.values() if "stylesheet" in entry]
    assert compiled_names == sorted("assets/" + name for name in views | typescripts)
    assert all(compiled["assets/" + n] == vue_baseline["assets/" + n] for n in views)
    assert all(compiled["assets/" + name] == baseline["assets/" + name] for name in stylesheets)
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
    edited_page = name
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
    # Editing a shared helper must recompile every owning chunk. Styles are
    # committed with the page script and restored from the same release.
    edits = {
        "frontend/src/api/admin/modelMappings.ts": ("'/admin/claude-openai-model-mappings'", "'/admin/catalog-test-only'"),
        "frontend/src/components/common/ResourcePageToolbar.vue": ("resource-search", "resource-query"),
        "frontend/src/components/modelMappings/ModelMappingsTable.vue": ("badge-orange", "badge-yellow"),
        "frontend/src/components/charts/ModelDistributionChart.vue": ("#94a3b8", "#94a3b9"),
        "frontend/src/components/charts/UserBreakdownSubTable.vue": ("max-w-[120px]", "max-w-[122px]"),
        "frontend/src/components/charts/TokenUsageTrend.vue": ("borderDash: [5, 5]", "borderDash: [4, 4]"),
        "frontend/src/components/charts/EndpointDistributionChart.vue": ("sm:gap-6", "sm:gap-5"),
        "frontend/src/components/common/LocaleSwitcher.vue": ("translateY(-4px)", "translateY(-6px)"),
        "frontend/src/utils/usageCosts.ts": ("Number.isFinite(inclusive)", "Number.isInteger(inclusive)"),
        "frontend/src/composables/useTheme.ts": ("(prefers-color-scheme: dark)", "(prefers-color-scheme: light)"),
        "frontend/src/utils/formatters.ts": ("1000000", "2000000"),
        "frontend/src/components/admin/payment/AdminRefundDialog.vue": ('id="refund-form"', 'id="changed-refund-form"'),
        "frontend/src/components/payment/orderUtils.ts": ("toLocaleString()", "toISOString()"),
        "recovered-ui/views/branding.ts": ("'omnixai'", "'Sample Plaza'"),
        "frontend/src/components/modelPlaza/PlazaFilterBar.vue": ("--chip-accent", "--fixture-accent"),
        "frontend/src/components/common/Pagination.vue": ("min-width: 4.5rem", "min-width: 4.75rem"),
        "frontend/src/views/admin/orders/PlanEditDialog.vue": ('id="plan-form"', 'id="edited-plan-form"'),
        "frontend/src/components/admin/payment/DailyRevenueChart.vue": ("pointHoverRadius: 5", "pointHoverRadius: 7"),
        "frontend/src/components/admin/payment/OrderStatsCards.vue": ("lg:grid-cols-4", "lg:grid-cols-3"),
        "frontend/src/components/common/LoadingSpinner.vue": ("0.75s", "0.85s"),
        "frontend/src/api/redeem.ts": ("pageSize = 20", "pageSize = 25"),
        "frontend/src/views/user/RedeemView.vue": ("translateY(-8px)", "translateY(-9px)"),
        "frontend/src/views/admin/RedeemView.vue": ('data-testid="redeem-hero"', 'data-testid="redeem-hero-edited"'),
        "frontend/src/components/common/GroupOptionItem.vue": ("font-weight: 600", "font-weight: 650"),
        "frontend/src/components/common/GroupBadge.vue": ("max-w-[10ch]", "max-w-[11ch]"),
        "frontend/src/components/common/ConfirmDialog.vue": ("space-x-3", "space-x-4"),
        "frontend/src/composables/useTableSelection.ts": ("selectedSet.value.size === 0", "selectedSet.value.size < 1"),
        "frontend/src/views/admin/affiliates/affiliateWithdrawOperation.ts": ("affiliate-withdraw-", "edited-withdraw-"),
        "frontend/src/components/payment/paymentFlow.ts": ("payment.recovery.current", "payment.recovery.edited"),
        "frontend/src/components/payment/providerConfig.ts": ("2026-03-25.dahlia", "fixture-version"),
        "frontend/src/utils/rechargeBonus.ts": ("MAX_RECHARGE_BONUS_TIERS = 20", "MAX_RECHARGE_BONUS_TIERS = 19"),
        "frontend/src/stores/payment.ts": ("[payment] Failed to fetch config", "[edited-payment] Failed to fetch config"),
        "frontend/src/utils/subscriptionQuota.ts": ("24 * 60 * 60 * 1000", "23 * 60 * 60 * 1000"),
        "frontend/src/api/usage.ts": ("'/usage/errors'", "'/usage/errors-edit-proof'"),
        "frontend/src/utils/tablePreferences.ts": ("DEFAULT_TABLE_PAGE_SIZE = 20", "DEFAULT_TABLE_PAGE_SIZE = 25"),
        "frontend/src/components/user/UserErrorDetailModal.vue": ('class="space-y-4 text-sm"', 'class="space-y-4 text-sm" data-edit-proof="1"'),
        "frontend/src/assets/icons/stripe.svg": ("#676BE5", "#765432"),
        "frontend/src/assets/icons/wxpay.svg": ('width="', 'data-recovered-icon="edited" width="'),
        "frontend/src/styles/announcement-markdown.css": ("text-[15px]", "text-[17px]"),
        "frontend/src/components/payment/AmountInput.vue": ('inputmode="decimal"', 'inputmode="numeric"'),
        "frontend/src/components/vendor/VendorAuditPanel.vue": ("vendor-audit-search", "vendor-audit-search-edited"),
        "recovered-ui/modules/VendorDashboardView-BBnSydGa.js": ('key:"audit",label:', 'key:"auditFixture",label:'),
        "frontend/src/utils/platformColors.ts": ("'Composite'", "'Composite fixture'"),
        "frontend/tailwind.config.js": ("200: '#d6d6d6'", "200: '#112244'"),
    }
    bundled_edits = {}
    for filename, (before, after) in edits.items():
        path = stage / filename
        original_text = path.read_text()
        assert before in original_text
        owners = []
        outputs = set()
        css_files = []
        for name, entry in manifest.items():
            dependencies = {item["source"] for item in entry.get("dependencies", entry.get("vue_dependencies", {})).values()}
            if filename in dependencies or filename == entry.get("vue_source") or filename in entry.get("build_inputs", {}):
                owners.append(name)
                outputs.add("assets/" + name)
                if "stylesheet" in entry and (filename.endswith(("PlazaFilterBar.vue", "Pagination.vue", "announcement-markdown.css", "/user/RedeemView.vue", "GroupOptionItem.vue", "LoadingSpinner.vue", "LocaleSwitcher.vue")) or filename in entry.get("build_inputs", {}) and entry["stylesheet"]["name"] == "ModelPlazaView-BdN34fya.css"):
                    css_files.append(embedded / "assets" / entry["stylesheet"]["name"])
                    outputs.add("assets/" + entry["stylesheet"]["name"])
        assert owners, filename
        path.write_text(original_text.replace(before, after))
        result = assemble(stage)
        assert sorted(result["compiled_vue"] + result["compiled_typescript"]) == sorted(owners)
        assert set(changed(baseline, hashes(embedded))) == outputs
        if filename.endswith("tailwind.config.js"):
            css = css_files[0].read_text()
            assert "17 34 68" in css and "@apply" not in css
        if filename.endswith("PlazaFilterBar.vue"):
            assert "--fixture-accent" in css_files[0].read_text()
        if filename.endswith("/Pagination.vue"):
            assert len(css_files) == 1 and "4.75rem" in css_files[0].read_text()
        bundled_edits[filename] = owners
        path.write_text(original_text)
    # Preserve independent edits to both ends of the global sheet across rebuilds.
    assemble(stage)
    shared = embedded / "assets/index-Rx2PaMz9.css"
    source_css = stage / "frontend/src/styles/announcement-markdown.css"
    clean_css, clean_source = shared.read_bytes(), source_css.read_bytes()
    before, after = b"/* unrelated leading rule */", b"/* unrelated trailing rule */"
    shared.write_bytes(before + clean_css + after)
    source_css.write_bytes(clean_source.replace(b"text-[15px]", b"text-[17px]"))
    assemble(stage)
    updated = shared.read_bytes()
    assert updated.startswith(before) and updated.endswith(after) and b".markdown-body{font-size:17px" in updated
    source_css.write_bytes(clean_source)
    assemble(stage)
    assert shared.read_bytes() == before + clean_css + after
    section = next(entry["stylesheet"]["section"] for entry in manifest.values() if "section" in entry.get("stylesheet", {}))
    shared.write_bytes(clean_css.replace(section["after"].encode(), b".unrelated-boundary{", 1))
    invalid_shared = hashes(embedded)
    rejected = subprocess.run([sys.executable, str(ui / "build.py"), "--embed"], capture_output=True)
    assert rejected.returncode and b"section boundaries" in rejected.stderr and hashes(embedded) == invalid_shared
    shared.write_bytes(clean_css)
    # Existing callers can still edit the readable JavaScript directly.
    for source_kind in ("vue_source", "typescript_source"):
        name, entry = next((n, e) for n, e in manifest.items() if "javascript_sha256" in e and source_kind in e)
        js = ui / "modules" / name
        old_js = js.read_bytes()
        js.write_bytes(old_js + b"\n// edit-directly\n")
        override = assemble(stage)
        assert override["edited"] == [name] and not override["compiled_vue"] and not override["compiled_typescript"]
        assert (embedded / "assets" / name).read_bytes() == js.read_bytes()
        vue = stage / entry[source_kind]
        old_vue = vue.read_bytes()
        vue.write_bytes(old_vue + b"\n")
        conflict = subprocess.run(
            [sys.executable, str(ui / "build.py"), "--embed"],
            capture_output=True,
            check=False,
        )
        assert conflict.returncode and b"JavaScript override" in conflict.stderr
        assert (embedded / "assets" / name).read_bytes() == js.read_bytes()
        js.write_bytes(old_js)
        vue.write_bytes(old_vue)
    assemble(stage)
    assert hashes(embedded) == baseline
    return {
        "file_count": len(baseline),
        "linked": forced["linked"],
        "editable_modules": len(manifest),
        "vue_sources": views,
        "typescript_sources": typescripts,
        "javascript_sources": len(manifest) - len(views) - len(typescripts),
        "forced_changed": compiled_names,
        "recompiled_identical_stylesheets": stylesheets,
        "source_edit_automatically_compiled": edited_page,
        "bundled_edits": bundled_edits,
        "unrelated_shared_css_edits_preserved": True,
        "invalid_shared_css_boundary_preserved_embed": True,
        "javascript_override_and_conflict_verified": True,
        "editable_javascript_files": sum(
            1
            for e in manifest.values()
            if ("vue_source" not in e and "typescript_source" not in e) or "javascript_sha256" in e or "bundle_entry" in e
        ),
        "invalid_edit_preserved_last_embedded_bytes": True,
        "restore_identical_across_all_files": True,
        "both_embedded_distributions_verified": True,
        "forced_vue_sha256": {"assets/"+n: compiled["assets/"+n] for n in views},
        "forced_typescript_sha256": {"assets/"+n: compiled["assets/"+n] for n in typescripts},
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
        f"Verified {result['file_count']} files and {len(result['vue_sources'])} Vue and {len(result['typescript_sources'])} TypeScript entry modules"
    )
