"""Submit the inert fixture from the real accounts page and verify its terminal selection."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit
from uuid import UUID

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "redeem-lab"))
from browser import page_for
from checkout_fixture import success
from playwright.sync_api import expect, sync_playwright
import guest_client as g


def run(browser, app, dist, elf):
    identity = success(app, "POST", "/api/v1/auth/login", data={"email": "operator@example.test",
                        "password": (g.GUEST / "synthetic-pass").read_text()})
    assert g.sql(app, "SELECT count(*) FROM accounts WHERE id=855020 AND type='apikey'") == "1"
    assets, calls = {}, []
    with page_for(browser, app, dist, elf, identity, assets, []) as (page, base):
        def capture(response):
            url = urlsplit(response.url)
            if "/accounts/batch-refresh" in url.path:
                calls.append((response, url))
        page.on("response", capture)
        page.on("dialog", lambda dialog: dialog.accept())
        page.goto(base+"/admin/accounts")
        checkboxes = page.locator("tbody tr input[type=checkbox]")
        expect(checkboxes).to_have_count(1)
        checkboxes.check()
        refresh = page.get_by_role("button", name="Refresh Token", exact=True)
        if not refresh.is_visible():
            page.get_by_role("button", name="Bulk Edit", exact=False).first.click()
        refresh.click()
        message = "Partially completed: 0 succeeded, 1 failed"
        expect(page.get_by_text(message, exact=True).first).to_be_visible()
        expect(checkboxes).to_be_checked()
        first, url = calls[0]
        assert url.query == "async=true" and first.status == 202 and first.request.method == "POST"
        assert first.request.post_data_json == {"account_ids": [855020]}
        id_ = first.json()["data"]["run_id"]
        assert UUID(id_).version == 4
        assert len(calls) >= 2
        for lookup, url in calls[1:]:
            assert lookup.request.method == "GET" and lookup.status == 200 and url.path.endswith("/"+id_)
        final = calls[-1][0].json()["data"]
        assert final["status"] == "completed_with_errors" and final["completed"] == final["failed"] == 1
        assert final["errors"][0]["account_id"] == 855020
        result = {"accepted": first.status, "lookup": calls[-1][0].status, "message": message,
                  "selected_after_reload": checkboxes.is_checked(), "status": final["status"]}
    return {"checks": result, "assets": assets}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    for key in ("original_dist", "original_elf", "restored_dist", "restored_elf", "output"):
        parser.add_argument(key, type=Path)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        result = {"vreference": run(browser, "vreference", args.original_dist, args.original_elf),
                  "latest": run(browser, "latest", args.restored_dist, args.restored_elf)}
        browser.close()
    assert result["vreference"]["checks"] == result["latest"]["checks"]
    args.output.write_text(json.dumps(result, indent=2)+"\n")
