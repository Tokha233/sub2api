"""Replay a deployment-written event to verify the recovered audit view independently of the missing producer."""

import json
import sys
from datetime import datetime
from pathlib import Path

from audit_browser import audit_page, verify_rows
from audit_ledger import ACCOUNT, api, list_events, setup
from compare import snapshot
import guest_client as g
from playwright.sync_api import expect, sync_playwright

out, original, restored, orig_elf, new_elf = map(Path, sys.argv[1:6])
source = "vreference"
owner, tokens = setup(source)
before = snapshot(source)
assert before["account"]["schedulable"] is False
code, body = api(
    source,
    "POST",
    f"/api/v1/vendor/accounts/{ACCOUNT}/recover-state",
    tokens["owner"],
    {},
)
after = snapshot(source)
assert code == 200 and not body["data"]["schedulable"]
assert before["account"] == after["account"] and before["review"] == after["review"]
assert after["audit"] == before["audit"] + 1
row = list_events(source, tokens["owner"], "?limit=1")[1]["data"][0]
assert (
    row["resource_id"] == ACCOUNT
    and row["action"] == "account.recover_state"
    and row["resource_type"] == "account"
)
assert row["metadata"] == {"cleared_error": False, "cleared_rate_limit": False}
target = "latest"
other_owner, other_tokens = setup(target)
assert (
    owner == other_owner and g.sql(target, "SELECT current_database()") == "app_latest"
)
# Copy only the fixed test event. Both processes have independently produced their own pause/resume history.

ts = datetime.fromisoformat(row["created_at"]).isoformat()
g.sql(
    target,
    f"""INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata,created_at)
    VALUES({other_owner},'account.recover_state','account',{ACCOUNT},
    '{{"cleared_error":false,"cleared_rate_limit":false}}','{ts}')""",
)
assert list_events(target, other_tokens["owner"], "?limit=1")[1]["data"] == [row]

result = {
    "origin": "vreference POST recover-state on a vendor-paused healthy account",
    "restore": "replayed audit event",
    "status": code,
    "persisted_account_unchanged": True,
    "row": row,
    "pages": {},
}
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    for app, dist, elf, token in (
        (source, original, orig_elf, tokens["owner"]),
        (target, restored, new_elf, other_tokens["owner"]),
    ):
        assets = {}
        with audit_page(browser, app, dist, elf, token, assets) as (pg, panel, reads):
            panel.get_by_test_id("vendor-audit-search").fill("CLEARED_ERROR")
            expect(panel.get_by_test_id("vendor-audit-count")).to_have_text("1 / 100")
            data = verify_rows(pg, panel, [row])
            panel.get_by_test_id("vendor-audit-detail").click()
            dialog = pg.get_by_role("dialog")
            detail = json.loads(dialog.locator("pre").inner_text())
            assert detail == row["metadata"]
            result["pages"][app] = {"rows": data, "detail": detail, "assets": assets}
    browser.close()
assert result["pages"][source]["rows"] == result["pages"][target]["rows"]
out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
