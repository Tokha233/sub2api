"""Exercise a neighboring page in the rebuilt vendor dashboard chunk."""

import json
import sys
from pathlib import Path
from urllib.parse import urlsplit
from audit_browser import audit_page
from audit_ledger import setup
from playwright.sync_api import expect, sync_playwright

out, original, restored, orig_elf, new_elf = map(Path, sys.argv[1:6])
result = {}
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    for app, dist, elf in (
        ("vreference", original, orig_elf),
        ("latest", restored, new_elf),
    ):
        _, tokens = setup(app)
        assets = {}
        with audit_page(browser, app, dist, elf, tokens["owner"], assets) as (
            pg,
            panel,
            reads,
        ):
            expect(panel.get_by_test_id("vendor-audit-count")).to_have_text("100 / 100")
            authority = urlsplit(pg.url).netloc
            pg.goto("http://" + authority + "/vendor/dashboard?tab=modelMappings")
            search = pg.get_by_test_id("vendor-model-mappings-search")
            expect(search).to_be_visible()
            headers = pg.locator("main table:visible thead th").all_inner_texts()
            assert headers[-1] == "Updated" and "Actions" not in headers
            search.fill("no such fixture")
            expect(pg.get_by_text("Read-only catalog", exact=True)).to_be_visible()
            pg.go_back()
            expect(panel.get_by_test_id("vendor-audit-count")).to_have_text("100 / 100")
            expect(panel.get_by_test_id("vendor-audit-detail")).to_have_count(20)
            result[app] = {
                "catalog_headers": headers,
                "audit_rows": 20,
                "assets": assets,
            }
    browser.close()
assert result["vreference"]["catalog_headers"] == result["latest"]["catalog_headers"]
out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
