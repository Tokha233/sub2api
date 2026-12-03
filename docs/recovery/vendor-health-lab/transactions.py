"""Verify the recovery row lock and transaction rollback in the isolated restored database."""
import json
import sys
from pathlib import Path

from compare import ACCOUNT, snapshot
from checkout_fixture import api, success
import guest_client as g


def run():
    app = "latest"
    assert g.sql(app, "SELECT current_database()") == "app_latest"
    admin = success(app, "POST", "/api/v1/auth/login", data={
        "email": "operator@example.test", "password": (g.GUEST / "synthetic-pass").read_text(),
    })["access_token"]
    locked = g.call("fixture-concurrent-manual-hold", app)
    assert not locked.get("Error"), locked.get("Error")
    lock_result = locked["Body"]
    assert lock_result == {"waited_for_row": True, "status": 200, "state": "t|t|f|t"}, lock_result

    g.sql(app, f"""UPDATE accounts SET status='active',schedulable=false,overload_until='2024-01-01',
        extra='{{}}',updated_at='2020-01-01' WHERE id={ACCOUNT};
        ALTER TABLE accounts ADD CONSTRAINT fixture_health_write_error CHECK (
        id <> {ACCOUNT} OR extra->'account_health'->>'state' <> 'probation') NOT VALID""")
    try:
        before = snapshot(app)
        count = f"SELECT count(*) FROM scheduler_outbox WHERE account_id={ACCOUNT}"
        outbox = g.sql(app, count)
        code, _ = api(app, "POST", f"/api/v1/admin/accounts/{ACCOUNT}/recover-state", admin, {})
        unchanged = before == snapshot(app)
        outbox_unchanged = outbox == g.sql(app, count)
        assert code == 500 and unchanged and outbox_unchanged
    finally:
        g.sql(app, "ALTER TABLE accounts DROP CONSTRAINT fixture_health_write_error")
    return {"concurrent_hold": lock_result,
            "failed_health_write": {"status": code, "account_unchanged": unchanged,
                                    "outbox_unchanged": outbox_unchanged}}


if __name__ == "__main__":
    Path(sys.argv[1]).write_text(json.dumps(run(), indent=2) + "\n")
