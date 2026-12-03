"""Open the recovered administrator route through the conventional frontend Vite build."""

import json
import sys
from pathlib import Path
from urllib.parse import urlsplit

from catalog_browser import event, observe_form, page_for, table_state
from catalog_ledger import ADMIN, BETA, identity
from playwright.sync_api import expect, sync_playwright


def run(browser, dist, elf):
    assets = {}
    app = "latest"
    states = {}
    with page_for(browser, app, dist, elf, identity(app, "admin"), assets, []) as (
        pg,
        url,
    ):
        pg.goto(url + "/admin/dashboard")
        link = pg.locator('a[href="/admin/claude-openai-model-mappings"]:visible').first
        expect(link).to_be_visible()
        link.click()
        box = pg.get_by_test_id("admin-model-mappings-search")
        expect(box).to_be_visible()
        expect(pg.locator("main table:visible code")).to_have_count(4)
        states["navigation"] = {
            "path": urlsplit(pg.url).path,
            "heading": pg.get_by_role(
                "heading", name="GPT Model Mappings", exact=True
            ).first.inner_text(),
        }
        expect(
            pg.get_by_text(
                "Platform-wide routing catalog. Administrators can maintain mapping rules.",
                exact=True,
            ).first
        ).to_be_visible()
        states["initial"] = table_state(pg)
        box.fill(" APIKEY ")
        expect(pg.locator("main table:visible code")).to_have_count(2)
        assert BETA["downstream_model_prefix"] in table_state(pg)["rows"][0]
        pg.get_by_test_id("admin-model-mappings-reset").click()
        pg.get_by_role("button", name="Create Mapping").click()
        form = pg.get_by_role("dialog")
        states["defaults"] = observe_form(pg)
        assert states["defaults"]["types"] == [
            {"model": "oauth", "options": 0},
            {"model": "medium", "options": 0},
        ]
        form.get_by_placeholder("claude-3").fill("fixture-catalog-native")
        form.get_by_placeholder("gpt-4o").fill("Native target")
        states["create"] = event(
            pg, "POST", ADMIN, form.get_by_role("button", name="Save", exact=True).click
        )
        expect(form).to_have_count(0)
        row = pg.locator("main table:visible tr").filter(
            has_text="fixture-catalog-native"
        )
        expect(row).to_contain_text("Native target")
        id = row.locator("td").first.inner_text()
        row.get_by_title("Edit", exact=True).click()
        form.get_by_placeholder("gpt-4o").fill("Revised")
        states["edit"] = event(
            pg,
            "PUT",
            ADMIN + "/" + id,
            form.get_by_role("button", name="Save", exact=True).click,
        )
        expect(row).to_contain_text("Revised")
        row.get_by_title("Delete", exact=True).click()
        states["delete"] = event(
            pg,
            "DELETE",
            ADMIN + "/" + id,
            form.get_by_role("button", name="Confirm", exact=True).click,
        )
        expect(row).to_have_count(0)
        assert all(states[k]["status"] == 200 for k in ("create", "edit", "delete"))
    with page_for(browser, app, dist, elf, identity(app, "member"), assets, []) as (
        pg,
        url,
    ):
        pg.goto(url + "/admin/claude-openai-model-mappings")
        pg.wait_for_url("**/dashboard")
        states["member-redirect"] = urlsplit(pg.url).path
        assert not pg.get_by_test_id("admin-model-mappings-search").count()
    return {"states": states, "assets": assets}


if __name__ == "__main__":
    out, dist, elf = map(Path, sys.argv[1:4])
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        result = run(browser, dist, elf)
        out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
        browser.close()
