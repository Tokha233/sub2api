"""Compare the owner-scoped audit feed with persistent rows after ordinary operations."""

import json
import sys
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "vendor-health-lab"))
from compare import ACCOUNT, clock, setup
from checkout_fixture import api
import guest_client as g

AUDIT = "/api/v1/vendor/audit"


def list_events(app, token, query=""):
    return api(app, "GET", AUDIT + query, token)


def run(app):
    owner, tokens = setup(app)
    peer = int(
        g.sql(
            app,
            "SELECT id FROM vendors WHERE email='account-maintenance-peer@example.test'",
        )
    )
    assert (
        g.sql(
            app,
            f"SELECT count(*) FROM vendor_audit_logs WHERE vendor_id IN ({owner},{peer})",
        )
        == "0"
    )
    checks = {}
    checks["empty"] = list_events(app, tokens["owner"])
    assert checks["empty"][1]["data"] == []
    g.sql(
        app,
        f"""BEGIN;
        INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata,created_at)
        SELECT {owner}, CASE WHEN n%3=0 THEN 'account.review' ELSE 'settings.update' END,
        CASE WHEN n%3=0 THEN 'account' ELSE 'settings' END,
        CASE WHEN n%11=0 THEN NULL ELSE 5000+n END,
        CASE WHEN n%7=0 THEN '{{}}'::jsonb ELSE jsonb_build_object('note','entry '||n,
          'labels',jsonb_build_object('batch','Night shift '||n)) END,
        '2025-10-01'::date+n*interval '1 minute' FROM generate_series(1,526) n;
        INSERT INTO vendor_audit_logs(vendor_id,action,resource_type,resource_id,metadata,created_at)
        VALUES ({peer},'peer-only.action','account',3000,'{{}}','2025-10-02');
        UPDATE accounts SET status='active',error_message='',schedulable=true,extra='{{}}' WHERE id={ACCOUNT};
        COMMIT""",
    )
    path = f"/api/v1/vendor/accounts/{ACCOUNT}"
    written = {}
    for action, schedulable in [("pause", False), ("resume", True)]:
        start = clock(app)
        code, body = api(app, "POST", path + "/" + action, tokens["owner"], {})
        assert code == 200 and body["data"]["schedulable"] == schedulable
        assert "credentials" not in body["data"]
        code, body = list_events(app, tokens["owner"], "?limit=1")
        row = body["data"][0]
        assert (
            code == 200
            and row["action"] == "account." + action
            and row["resource_id"] == ACCOUNT
        )
        assert (
            row["vendor_id"] == owner
            and row["resource_type"] == "account"
            and row["metadata"] == {}
        )
        assert start <= datetime.fromisoformat(row["created_at"]) <= clock(app)
        row_id = int(row["id"])
        raw = g.sql(
            app, f"SELECT to_jsonb(a) FROM vendor_audit_logs a WHERE id={row_id}"
        )
        stored = json.loads(raw)
        assert datetime.fromisoformat(stored["created_at"]) == datetime.fromisoformat(
            row["created_at"]
        )
        assert all(row[k] == stored[k] for k in row if k != "created_at")
        checks[action] = {
            "status": code,
            "schedulable": schedulable,
            "row": {**row, "created_at": "<within request>"},
        }
        written[row_id] = row["created_at"]
    try:
        g.sql(
            app, f"UPDATE vendor_audit_logs SET created_at=created_at WHERE id={row_id}"
        )
    except RuntimeError as err:
        assert "vendor audit logs are append-only" in str(err)
    else:
        raise AssertionError("audit history must be append-only")
    checks["append-only"] = {"update_rejected": True}
    query_cases = [
        ("default", "", 100),
        ("one", "?limit=1", 1),
        ("trim", "?limit=%202%20", 2),
        ("invalid", "?limit=bad", 100),
        ("negative", "?limit=-1", 100),
        ("zero", "?limit=0", 100),
        ("exact-max", "?limit=500", 500),
        ("above-max", "?limit=999", 500),
        ("ignored-filter", "?action=peer-only.action&offset=3&limit=2", 2),
    ]
    for label, query, size in query_cases:
        code, body = list_events(app, tokens["owner"], query)
        rows = body["data"]
        assert code == 200 and len(rows) == size
        assert {r["vendor_id"] for r in rows} == {owner}
        assert rows[0]["action"] == "account.resume"
        assert [r["created_at"] for r in rows] == sorted(
            (r["created_at"] for r in rows), reverse=True
        )
        for row in rows:
            if row["id"] in written:
                assert row["created_at"] == written[row["id"]]
                row["created_at"] = "<within request>"
        checks[label] = {"status": code, "body": body}
    for role, expected in (
        ("anonymous", 401),
        ("member", 403),
        ("admin", 403),
        ("peer", 200),
    ):
        code, body = list_events(app, tokens[role], "?limit=5")
        assert code == expected
        if role == "peer":
            assert [(r["vendor_id"], r["action"]) for r in body["data"]] == [
                (peer, "peer-only.action")
            ]
            body["data"][0]["created_at"] = "<peer fixture>"
        checks[role] = {"status": code, "body": body}
    g.sql(app, f"UPDATE vendors SET status='suspended' WHERE id={owner}")
    try:
        code, body = list_events(app, tokens["owner"])
        assert code == 403
        checks["suspended"] = {"status": code, "body": body}
    finally:
        g.sql(app, f"UPDATE vendors SET status='active' WHERE id={owner}")
    return checks


if __name__ == "__main__":
    out = Path(sys.argv[1])
    result = {app: run(app) for app in ("vreference", "latest")}
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    assert result["vreference"] == result["latest"], out
