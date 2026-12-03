"""Use the admin and vendor pages in a real browser against the paired catalog databases."""

import json
import sys
from datetime import datetime
from pathlib import Path
from urllib.parse import urlsplit

import guest_client as guest
from catalog_ledger import (
    ADMIN,
    ALPHA,
    APPS,
    BETA,
    PREFIX,
    VENDOR,
    api,
    identity,
    vendor_login,
)
from playwright.sync_api import expect, sync_playwright

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "redeem-lab"))
from browser import page_for


def table_state(pg):
    table = pg.locator("main table:visible")
    return {
        "headers": table.locator("thead th").all_inner_texts(),
        "rows": table.locator("tbody tr").evaluate_all(
            "rows=>rows.map(row=>Array.from(row.cells, c=>c.innerText.trim()))"
        ),
    }


def verify_search(pg, role):
    box = pg.get_by_test_id(role + "-model-mappings-search")
    reset = pg.get_by_test_id(role + "-model-mappings-reset")
    out = {}
    for typed, n in [
        (" TARGET-b ", 1),
        ("High", 1),
        ("apikey", 1),
        ("unknown-model", 0),
        ("1", 1),
    ]:
        box.fill(typed)
        expect(pg.locator("main table:visible code")).to_have_count(n * 2)
        out[typed] = {
            "rows": table_state(pg)["rows"],
            "count": pg.locator("main span.tabular-nums:visible").first.inner_text(),
        }
    reset.click()
    expect(box).to_have_value("")
    expect(pg.locator("main table:visible code")).to_have_count(4)
    assert not reset.count()
    return out


def observe_form(pg):
    dialog = pg.get_by_role("dialog")
    return {
        "title": dialog.get_by_role("heading").inner_text(),
        "prefix": dialog.get_by_placeholder("claude-3").input_value(),
        "model": dialog.get_by_placeholder("gpt-4o").input_value(),
        "enabled": dialog.get_by_role("checkbox").is_checked(),
        "types": dialog.locator("select").evaluate_all(
            "xs=>xs.map(x=>({model:x.getAttribute('modelvalue'),options:x.options.length}))"
        ),
    }


def event(pg, method, path, run):
    def matches(response):
        return urlsplit(response.url).path == path and response.request.method == method

    with pg.expect_response(matches) as reply:
        run()
    response = reply.value
    return {
        "method": method,
        "status": response.status,
        "sent": response.request.post_data_json if method in ("POST", "PUT") else None,
    }


def admin_run(browser, app, dist, elf, assets):
    admin = identity(app, "admin")
    states = {}
    calls = {}
    with page_for(browser, app, dist, elf, admin, assets, []) as (pg, url):
        pg.goto(url + "/admin/claude-openai-model-mappings")
        expect(pg.locator("main table:visible code")).to_have_count(4)
        states["admin-initial"] = table_state(pg)
        assert states["admin-initial"]["headers"][-1] == "Actions"
        assert [r[3:6] for r in states["admin-initial"]["rows"]] == [
            ["OAuth", "high", "Enabled"],
            ["API Key", "—", "Disabled"],
        ]
        states["admin-search"] = verify_search(pg, "admin")
        for i in range(2):
            pg.get_by_role("columnheader", name="ID", exact=True).click()
            states["admin-sort-" + str(i)] = table_state(pg)
        calls["refresh"] = event(
            pg, "GET", ADMIN, pg.get_by_role("button", name="Refresh", exact=True).click
        )
        form = pg.get_by_role("dialog")
        pg.get_by_role("button", name="Create Mapping").click()
        states["create-defaults"] = observe_form(pg)
        assert states["create-defaults"]["types"] == [
            {"model": "oauth", "options": 0},
            {"model": "medium", "options": 0},
        ]
        form.get_by_role("button", name="Save", exact=True).click()
        states["required"] = form.locator("input:invalid").count()
        assert states["required"] == 2
        form.get_by_role("button", name="Cancel", exact=True).click()
        expect(pg.locator("main table:visible code")).to_have_count(4)
        pg.get_by_role("button", name="Create Mapping").click()
        prefix = PREFIX + "browser"
        form.get_by_placeholder("claude-3").fill(prefix)
        form.get_by_placeholder("gpt-4o").fill("Browser target")
        calls["create"] = event(
            pg, "POST", ADMIN, form.get_by_role("button", name="Save", exact=True).click
        )
        assert calls["create"] == {
            "method": "POST",
            "status": 200,
            "sent": {
                "downstream_model_prefix": prefix,
                "upstream_model": "Browser target",
                "account_type": "oauth",
                "effort": "medium",
                "enabled": True,
            },
        }
        expect(form).to_have_count(0)
        expect(pg.locator("main table:visible code")).to_have_count(6)
        states["created"] = table_state(pg)
        row = pg.locator("main table:visible tr").filter(has_text=prefix)
        row.get_by_title("Edit", exact=True).click()
        states["edit-created"] = observe_form(pg)
        form.get_by_placeholder("gpt-4o").fill("Edited target")
        form.get_by_role("checkbox").uncheck()
        item = next(
            v
            for v in api(app, "GET", ADMIN, admin["access_token"])[1]["data"]
            if v["downstream_model_prefix"] == prefix
        )
        resource = ADMIN + "/" + str(item["id"])
        calls["update"] = event(
            pg,
            "PUT",
            resource,
            form.get_by_role("button", name="Save", exact=True).click,
        )
        expect(row).to_contain_text("Edited target")
        expect(row).to_contain_text("Disabled")
        states["edited"] = table_state(pg)
        # Opening and canceling an API Key row never materializes the effort selector.
        pg.locator("main table:visible tr").filter(
            has_text=BETA["downstream_model_prefix"]
        ).get_by_title("Edit", exact=True).click()
        states["edit-key"] = observe_form(pg)
        assert states["edit-key"]["types"] == [{"model": "apikey", "options": 0}]
        form.get_by_placeholder("gpt-4o").fill("temporary")
        form.get_by_role("button", name="Cancel", exact=True).click()
        expect(pg.get_by_text("Target-B", exact=True).first).to_be_visible()
        row.get_by_title("Delete", exact=True).click()
        states["delete-confirm"] = form.inner_text()
        assert prefix in states["delete-confirm"]
        form.get_by_role("button", name="Cancel", exact=True).click()
        expect(row).to_be_visible()
        row.get_by_title("Delete", exact=True).click()
        calls["delete"] = event(
            pg,
            "DELETE",
            resource,
            form.get_by_role("button", name="Confirm", exact=True).click,
        )
        expect(row).to_have_count(0)
        states["deleted"] = table_state(pg)
        # A second administrator deletes a row after the editor opened.
        resp, item = api(
            app,
            "POST",
            ADMIN,
            admin["access_token"],
            {**ALPHA, "downstream_model_prefix": PREFIX + "stale"},
        )
        assert resp == 200
        stale = ADMIN + "/" + str(item["data"]["id"])
        pg.get_by_role("button", name="Refresh", exact=True).click()
        pg.locator("main table:visible tr").filter(
            has_text=PREFIX + "stale"
        ).get_by_title("Edit", exact=True).click()
        assert api(app, "DELETE", stale, admin["access_token"])[0] == 200
        calls["stale"] = event(
            pg, "PUT", stale, form.get_by_role("button", name="Save", exact=True).click
        )
        expect(form.get_by_role("button", name="Save", exact=True)).to_be_enabled()
        assert calls["stale"]["status"] == 400
        states["stale-form"] = observe_form(pg)
        expect(pg.get_by_text("mapping not found", exact=True).first).to_be_visible()
        form.get_by_role("button", name="Cancel", exact=True).click()
        key_row = pg.locator("main table:visible tr").filter(
            has_text=BETA["downstream_model_prefix"]
        )
        key_row.get_by_title("Edit", exact=True).click()
        form.get_by_placeholder("gpt-4o").fill("Target-B revised")
        form.get_by_role("checkbox").check()
        calls["key-saved"] = event(
            pg,
            "PUT",
            ADMIN + "/2",
            form.get_by_role("button", name="Save", exact=True).click,
        )
        assert calls["key-saved"]["sent"] == {
            **BETA,
            "upstream_model": "Target-B revised",
            "enabled": True,
        }
        expect(key_row).to_contain_text("Target-B revised")
        states["key-saved"] = table_state(pg)
        # Check the server-assigned modification time before fixing it for the cross-ELF locale comparison.
        updated = next(
            r
            for r in api(app, "GET", ADMIN, admin["access_token"])[1]["data"]
            if r["id"] == 2
        )
        assert updated["upstream_model"] == "Target-B revised" and updated["enabled"]
        assert datetime.fromisoformat(updated["updated_at"]) > datetime.fromisoformat(
            updated["created_at"]
        )
        guest.sql(
            app,
            "UPDATE claude_openai_model_mappings SET updated_at='2024-02-04 08:09Z' WHERE id=2",
        )
        pg.evaluate((HERE / "shared_controls.js").read_text())
        host = pg.locator("#toolbar-example")
        box = host.get_by_test_id("resource-search")
        states["toolbar-default"] = {
            "text": host.inner_text(),
            "placeholder": box.get_attribute("placeholder"),
        }
        expect(host.get_by_role("heading", name="Fixture catalog")).to_be_visible()
        box.fill("  Alpha  ")
        host.get_by_test_id("resource-reset").click()
        states["toolbar-changes"] = pg.evaluate("catalogToolbar.values")
        assert states["toolbar-changes"] == ["Alpha", ""]
        pg.evaluate("catalogToolbar.update({showHeading:false})")
        expect(host.get_by_role("heading", include_hidden=True)).to_be_hidden()
        pg.set_viewport_size({"width": 390, "height": 844})
        expect(host.get_by_role("heading", name="Fixture catalog")).to_be_visible()
        pg.evaluate(
            "catalogToolbar.update({showMobileHeading:false,placeholder:'',countTestId:'number-of-mappings'})"
        )
        states["toolbar-mobile"] = {
            "headings": host.locator("h2").count(),
            "count": host.get_by_test_id("number-of-mappings").inner_text(),
            "placeholder": box.get_attribute("placeholder"),
        }
        assert states["toolbar-mobile"] == {
            "headings": 0,
            "count": "2 / 5 items",
            "placeholder": "",
        }
        pg.evaluate("catalogToolbar.close()")
    with page_for(browser, app, dist, elf, admin, assets, [], language="zh") as (
        pg,
        url,
    ):
        pg.context.add_init_script("localStorage.setItem('sub2api_locale','zh')")
        pg.goto(url + "/admin/claude-openai-model-mappings")
        expect(pg.locator("html")).to_have_attribute("lang", "zh")
        expect(pg.locator("main table:visible code")).to_have_count(4)
        states["admin-zh"] = table_state(pg)
        assert "上游模型" in states["admin-zh"]["headers"]
        states["zh-search"] = pg.get_by_test_id(
            "admin-model-mappings-search"
        ).get_attribute("placeholder")
        pg.set_viewport_size({"width": 390, "height": 844})
        main = pg.locator("main")
        expect(main.locator("table:visible")).to_have_count(0)
        expect(
            main.get_by_text(ALPHA["downstream_model_prefix"], exact=True).first
        ).to_be_visible()
        states["mobile-admin"] = {
            "width": pg.evaluate("document.documentElement.scrollWidth"),
            "text": main.inner_text(),
        }
    return states, calls


def vendor_run(browser, app, dist, elf, assets):
    login = vendor_login(app)
    anon = {"user": {"id": 0, "role": "vendor"}, "access_token": ""}
    states = {}
    with page_for(browser, app, dist, elf, anon, assets, []) as (pg, url):
        pg.context.add_init_script(
            "localStorage.setItem('vendor_token',"
            + json.dumps(login["access_token"])
            + ")"
        )
        pg.goto(url + "/vendor/dashboard?tab=modelMappings")
        expect(pg.locator("main table:visible code")).to_have_count(4)
        states["vendor-initial"] = table_state(pg)
        assert (
            states["vendor-initial"]["headers"][-1] == "Updated"
            and len(states["vendor-initial"]["rows"]) == 2
        )
        assert [r[-1] for r in states["vendor-initial"]["rows"]] == [
            "2/3/2024, 3:04:00 AM",
            "2/4/2024, 8:09:00 AM",
        ]
        assert states["vendor-initial"]["rows"][1][2:6] == [
            "Target-B revised",
            "API Key",
            "—",
            "Enabled",
        ]
        assert (
            pg.locator(
                'main table:visible button[title="Edit"],main table:visible button[title="Delete"]'
            ).count()
            == 0
        )
        expect(pg.get_by_text("Read-only catalog", exact=True)).to_be_visible()
        states["vendor-search"] = verify_search(pg, "vendor")
        refresh = pg.locator("main button").filter(has_text="Refresh").first
        states["vendor-refresh"] = event(pg, "GET", VENDOR, refresh.click)
        pg.set_viewport_size({"width": 390, "height": 844})
        main = pg.locator("main")
        expect(main.locator("table:visible")).to_have_count(0)
        expect(
            main.get_by_text(BETA["downstream_model_prefix"], exact=True).first
        ).to_be_visible()
        states["mobile-vendor"] = {
            "width": pg.evaluate("document.documentElement.scrollWidth"),
            "text": main.inner_text(),
        }
    return states


def run(browser, app, dist, elf):
    assets = {}
    states, calls = admin_run(browser, app, dist, elf, assets)
    states.update(vendor_run(browser, app, dist, elf, assets))
    return {"states": states, "requests": calls, "assets": assets}


if __name__ == "__main__":
    out, original, restored, orig_elf, restored_elf = map(Path, sys.argv[1:6])
    result = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in zip(APPS, (original, restored), (orig_elf, restored_elf)):
            result[app] = run(browser, app, dist, elf)
            out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
        browser.close()
    assert result["vreference"]["states"] == result["latest"]["states"]
    assert result["vreference"]["requests"] == result["latest"]["requests"]
