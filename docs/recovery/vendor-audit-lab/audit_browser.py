"""Drive the audit tab in both ELF services and compare it with each vendor's own API feed."""

import json
import sys
from contextlib import contextmanager
from pathlib import Path
from urllib.parse import urlsplit

from audit_ledger import AUDIT, ACCOUNT, HERE, api, list_events, setup

sys.path.insert(0, str(HERE.parent / "redeem-lab"))
from browser import page_for
from checkout_fixture import success
import guest_client as g
from playwright.sync_api import expect, sync_playwright


@contextmanager
def audit_page(browser, app, dist, elf, token, assets, language="en"):
    anon = {"user": {"id": 0, "role": "vendor"}, "access_token": ""}
    with page_for(browser, app, dist, elf, anon, assets, [], language) as (pg, url):
        reads = []

        def observe(reply):
            parsed = urlsplit(reply.url)
            if parsed.path == AUDIT:
                reads.append((reply.status, parsed.query))

        pg.on("response", observe)
        pg.context.add_init_script(
            "localStorage.setItem('vendor_token'," + json.dumps(token) + ")"
        )
        pg.context.add_init_script(
            "localStorage.setItem('sub2api_locale'," + json.dumps(language) + ")"
        )
        pg.goto(url + "/vendor/dashboard?tab=audit")
        expect(pg.locator("html")).to_have_attribute("lang", language)
        panel = pg.get_by_test_id("vendor-audit-panel")
        expect(panel.locator("table")).to_be_visible()
        yield pg, panel, reads


def feed(app, token):
    code, body = list_events(app, token, "?limit=100")
    assert code == 200
    return body["data"]


def verify_rows(pg, panel, expected):
    expect(panel.get_by_test_id("vendor-audit-detail")).to_have_count(len(expected))
    raw = panel.locator("tbody tr").evaluate_all(
        "rs=>rs.map(r=>Array.from(r.cells,c=>c.innerText))"
    )
    if not expected:
        return raw
    assert len(raw) == len(expected)
    records = []
    times = pg.evaluate(
        "values=>values.map(v=>new Date(v).toLocaleString())",
        [r["created_at"] for r in expected],
    )
    metadata = pg.evaluate(
        "values=>values.map(v=>v && Object.keys(v).length ? JSON.stringify(v) : '—')",
        [r.get("metadata") for r in expected],
    )
    for cells, row, when, summary in zip(raw, expected, times, metadata):
        resource = row["resource_type"] + (
            " #" + str(row["resource_id"]) if row.get("resource_id") else ""
        )
        assert cells[:4] == [when, row["action"], resource, summary], (
            cells,
            row,
            summary,
        )
        records.append([row["id"], row["action"], resource, summary, cells[4]])
    assert (
        panel.locator("tbody tr td[title]").evaluate_all("cells=>cells.map(c=>c.title)")
        == metadata
    )
    return records


def screenshot_state(pg, panel, expected, matched):
    expect(panel.get_by_test_id("vendor-audit-count")).to_have_text(f"{matched} / 100")
    return {
        "rows": verify_rows(pg, panel, expected),
        "count": panel.get_by_test_id("vendor-audit-count").inner_text(),
        "position": panel.locator("[data-pagination-position]").all_inner_texts(),
    }


def check_app(browser, app, dist, elf):
    owner, tokens = setup(app)
    token = tokens["owner"]
    entries = feed(app, token)
    assert len(entries) == 100
    assets, states = {}, {}
    with audit_page(browser, app, dist, elf, token, assets) as (pg, panel, reads):
        states["first"] = screenshot_state(pg, panel, entries[:20], 100)
        states["headers"] = panel.locator("thead th").all_inner_texts()
        assert states["headers"] == ["Time", "Action", "Resource", "Details", "Actions"]
        selector = panel.get_by_test_id("vendor-audit-action")
        resource = panel.get_by_test_id("vendor-audit-resource")
        states["action-options"] = selector.locator("option").all_text_contents()
        states["resource-options"] = resource.locator("option").all_text_contents()
        assert states["action-options"][1:] == sorted(
            {row["action"] for row in entries}
        )
        assert states["resource-options"][1:] == sorted(
            {row["resource_type"] for row in entries}
        )
        pager = panel.get_by_test_id("vendor-audit-pagination")
        pager.get_by_role("button", name="Next", exact=True).click()
        states["page-two"] = screenshot_state(pg, panel, entries[20:40], 100)
        search = panel.get_by_test_id("vendor-audit-search")
        search.fill(" NiGht ShIfT 526 ")
        found = [r for r in entries if r.get("metadata", {}).get("note") == "entry 526"]
        assert len(found) == 1
        states["nested-search"] = screenshot_state(pg, panel, found, 1)
        panel.get_by_test_id("vendor-audit-detail").first.click()
        dialog = pg.get_by_role("dialog")
        expect(dialog).to_be_visible()
        detail = dialog.locator("pre").inner_text()
        assert json.loads(detail) == found[0]["metadata"] and "\n" in detail
        states["detail"] = {
            "record": dialog.locator("dd").all_inner_texts(),
            "metadata": detail,
        }
        assert states["detail"]["record"][-1] == "#" + str(found[0]["id"])
        pg.keyboard.press("Escape")
        expect(dialog).not_to_be_visible()
        panel.get_by_test_id("vendor-audit-reset").click()
        selector.select_option("account.review")
        filtered = [r for r in entries if r["action"] == "account.review"]
        states["action-filter"] = screenshot_state(
            pg, panel, filtered[:20], len(filtered)
        )
        resource.select_option("settings")
        states["combined-no-match"] = screenshot_state(pg, panel, [], 0)
        expect(pager).to_have_count(0)
        panel.get_by_test_id("vendor-audit-reset").click()
        pager.get_by_role("button", name="Per page").click()
        pg.get_by_role("option", name="50", exact=True).click()
        states["size-50"] = screenshot_state(pg, panel, entries[:50], 100)
        pager.get_by_role("button", name="Next", exact=True).click()
        states["last-page"] = screenshot_state(pg, panel, entries[50:], 100)
        expect(pager.get_by_role("button", name="Next", exact=True)).to_be_disabled()
        pager.get_by_role("button", name="Per page").click()
        pg.get_by_role("option", name="100", exact=True).click()
        states["size-100"] = screenshot_state(pg, panel, entries, 100)
        # The client downloads 100 rows once. Filter, detail and pagination reuse that list.
        assert reads == [(200, "limit=100")], reads
        code, _ = api(
            app, "POST", f"/api/v1/vendor/accounts/{ACCOUNT}/pause", token, {}
        )
        assert code == 200
        pg.reload()
        fresh = feed(app, token)
        states["new-event"] = screenshot_state(pg, panel, fresh[:20], 100)
        assert (
            fresh[0]["action"] == "account.pause" and fresh[0]["id"] != entries[0]["id"]
        )
        states["reads"] = reads
        assert reads == [(200, "limit=100")] * 2
        pg.set_viewport_size({"width": 390, "height": 844})
        expect(panel.locator(".mobile-mode")).to_be_visible()
        states["mobile"] = panel.locator(
            "table"
        ).evaluate("""t=>({page:document.documentElement.scrollWidth,
            viewport:innerWidth, table:t.clientWidth, scrollable:t.parentElement.scrollWidth>t.parentElement.clientWidth})""")
    with audit_page(browser, app, dist, elf, tokens["peer"], assets, "zh") as (
        pg,
        panel,
        reads,
    ):
        peer = feed(app, tokens["peer"])
        assert [r["action"] for r in peer] == ["peer-only.action"]
        states["peer-zh"] = verify_rows(pg, panel, peer)
        states["zh-headers"] = panel.locator("thead th").all_inner_texts()
        assert states["zh-headers"] != states["headers"] and any(
            "时间" in text for text in states["zh-headers"]
        )
    email = "empty-audit-browser@example.test"
    password = (g.GUEST / "synthetic-pass").read_text()
    success(
        app,
        "POST",
        "/api/v1/admin/vendors",
        tokens["admin"],
        {"email": email, "password": password, "username": "empty ledger"},
    )
    empty = success(
        app,
        "POST",
        "/api/v1/vendor/auth/login",
        data={"email": email, "password": password},
    )["access_token"]
    with audit_page(browser, app, dist, elf, empty, assets) as (pg, panel, reads):
        assert feed(app, empty) == []
        states["empty"] = verify_rows(pg, panel, [])
        expect(panel.get_by_test_id("vendor-audit-count")).to_have_text("0 / 0")
        expect(panel.get_by_test_id("vendor-audit-pagination")).to_have_count(0)
        assert states["empty"] != states["combined-no-match"]["rows"]
    return {"states": states, "assets": assets}


if __name__ == "__main__":
    out, original, restored, orig_elf, new_elf = map(Path, sys.argv[1:6])
    results = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in (
            ("vreference", original, orig_elf),
            ("latest", restored, new_elf),
        ):
            results[app] = check_app(browser, app, dist, elf)
            out.write_text(json.dumps(results, indent=2, ensure_ascii=False) + "\n")
        browser.close()
    assert results["vreference"]["states"] == results["latest"]["states"], out
