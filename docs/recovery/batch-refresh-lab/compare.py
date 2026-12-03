"""Compare ordinary administrative job progress using synthetic accounts in a no-NIC guest."""
import argparse
import json
import sys
import time
import uuid
from datetime import datetime
from pathlib import Path
from urllib.parse import quote, urlencode

labs = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(labs / "vendor-health-lab"), str(labs / "payment-return-lab")]
# The reusable vendor health fixture creates one inert API-key account and four actors.
import importlib.util
spec = importlib.util.spec_from_file_location("health_fixture", labs / "vendor-health-lab/compare.py")
fixture = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fixture)
from checkout_fixture import api, success
import guest_client as g

PATH = "/api/v1/admin/accounts/batch-refresh"
ACCOUNT = fixture.ACCOUNT
MISSING = 902003


def second_admin(app, admin):
    email = "other-batch-admin@example.test"
    password = (g.GUEST / "synthetic-pass").read_text()
    if g.sql(app, f"SELECT count(*) FROM users WHERE email='{email}'") == "0":
        success(app, "POST", "/api/v1/admin/users", admin, {"email": email, "password": password})
    uid = int(g.sql(app, f"UPDATE users SET role='admin' WHERE email='{email}' RETURNING id").splitlines()[0])
    ack = json.dumps({"version": "v2026.06.10", "admin_user_id": uid, "user_agent": "synthetic-local-fixture"})
    g.sql(app, f"INSERT INTO settings(key,value) VALUES('admin_compliance_acknowledgement:{uid}', '{ack}') ON CONFLICT DO NOTHING")
    return success(app, "POST", "/api/v1/auth/login", data={"email": email, "password": password})["access_token"]


def run(app, baseline=False):
    _, tokens = fixture.setup(app)
    admin = tokens["admin"]
    rows = {}
    def post(ids, query="", actor=admin, **extra):
        return api(app, "POST", PATH + query, actor, {"account_ids": ids, **extra})
    def get(id_, actor=admin):
        return api(app, "GET", PATH + "/" + id_, actor)
    if baseline:
        rows["submit"] = post([MISSING, MISSING], "?async=true")
        data = rows["submit"][1].get("data", {})
        if "run_id" in data:
            assert uuid.UUID(data["run_id"]).version == 4
            data["run_id"] = "<uuid>"
        rows["unknown"] = get("9ae13f40-0731-46aa-91db-f0c87f40dad9")
        return rows

    other = second_admin(app, admin)
    ids_seen = set()
    def ticket(ids, query="?async=true", actor=admin):
        c, body = post(ids, query, actor)
        assert c == 202 and body["code"] == 0 and body["message"] == "accepted", (c, body)
        data = body["data"]
        id_ = data["run_id"]
        assert uuid.UUID(id_).version == 4 and str(uuid.UUID(id_)) == id_ and id_ not in ids_seen
        assert data == {"status": "queued", "total": len(set(ids)), "run_id": id_}
        ids_seen.add(id_)
        return id_, [c, {**body, "data": {**data, "run_id": "<uuid>"}}]
    def snapshot(id_, actor=admin, terminal=True):
        for _ in range(120):
            c, body = get(id_, actor)
            assert c == 200 and body["data"]["run_id"] == id_
            data = body["data"]
            if not terminal or data["status"] in ("completed", "completed_with_errors", "failed"):
                break
            time.sleep(0.1)
        else:
            raise AssertionError("job did not finish")
        stamp = datetime.fromisoformat(data["updated_at"].replace("Z", "+00:00"))
        now = datetime.fromisoformat(g.sql(app, "SELECT clock_timestamp()"))
        assert 0 <= (now-stamp).total_seconds() < 120
        if terminal:
            assert get(id_, actor) == (c, body)
        return [c, {**body, "data": {**data, "run_id": "<uuid>", "updated_at": "<checked UTC timestamp>"}}]

    unchanged = lambda: g.sql(app, f"SELECT to_jsonb(a)::text FROM accounts a WHERE id={ACCOUNT}")
    before = unchanged()
    for name, ids, query in [
        ("sync-mixed", [ACCOUNT, MISSING, ACCOUNT], ""),
        ("sync-missing-order", [MISSING, MISSING-2, MISSING, MISSING-1], ""),
        ("empty", [], "?async=true"), ("zero", [0], ""), ("negative", [ACCOUNT, -1], "?async=true"),
        ("500-before-dedup", [MISSING]*500, ""), ("501-before-dedup", [-1]+[MISSING]*500, "?async=true"),
        ("false", [MISSING], "?async=false"), ("unknown-flag", [MISSING], "?async=other"),
    ]:
        rows[name] = post(ids, query)
    rows["body-flag"] = post([MISSING], **{"async": True})
    rows["missing-field"] = api(app, "POST", PATH, admin, {})
    for label, params in [
        ("list-default", {}), ("list-all", {"status": "all"}), ("list-all-case", {"status": " ALL "}),
        ("list-error", {"status": "ERROR"}), ("list-active", {"status": "active"}),
        ("list-invalid", {"status": "invalid"}), ("list-search", {"search": "manual"}),
        ("list-query", {"query": "not-a-fixture"}), ("list-priority", {"query": "manual", "search": "absent"}),
        ("list-empty-query", {"query": "", "search": "absent"}),
    ]:
        c, body = api(app, "GET", "/api/v1/admin/accounts?"+urlencode(params), admin)
        if c == 200:
            data = body["data"]
            rows[label] = [c, data["total"], [item["id"] for item in data["items"]]]
        else:
            rows[label] = [c, body]
    held = None
    for label, query, actor, ids in [
        ("primary", "true", admin, [ACCOUNT, MISSING, ACCOUNT]), ("secondary", "on", other, [MISSING]),
        ("numeric", "1", admin, [MISSING]), ("capitalized", "True", admin, [MISSING]),
        ("ordered", "yes", admin, [MISSING, MISSING-2, MISSING, MISSING-1]),
    ]:
        id_, rows[label+"-ticket"] = ticket(ids, "?async="+query, actor)
        rows[label+"-status"] = snapshot(id_, actor)
        if label == "primary":
            held = id_
            rows["lookup-with-spaces"] = get(quote(" "+id_+" "))[0]
            rows["lookup-uppercase"] = get(id_.upper())
            rows["secondary-reads-primary"] = get(id_, other)
        elif label == "secondary":
            rows["primary-reads-secondary"] = get(id_, admin)
    rows["unknown-job"] = get("9ae13f40-0731-46aa-91db-f0c87f40dad9")
    for role in ("anonymous", "member", "owner"):
        rows[role+"-submit"] = post([MISSING], "?async=true", tokens[role])
        rows[role+"-lookup"] = get(held, tokens[role])

    assert g.sql(app, "SELECT current_database()") == "app_"+app
    g.sql(app, "ALTER TABLE accounts RENAME TO accounts_batch_fixture")
    try:
        rows["database-sync-error"] = post([MISSING, ACCOUNT])
        id_, rows["database-error-ticket"] = ticket([MISSING, ACCOUNT])
        rows["database-error-status"] = snapshot(id_)
    finally:
        g.sql(app, "ALTER TABLE accounts_batch_fixture RENAME TO accounts")

    # A delayed view of this disposable table keeps 20 reads in flight. No upstream is contacted.
    g.sql(app, """BEGIN; ALTER TABLE accounts RENAME TO accounts_batch_fixture;
        CREATE VIEW accounts AS SELECT a.* FROM accounts_batch_fixture a CROSS JOIN (SELECT pg_sleep(8)) wait;
        COMMIT""")
    try:
        delayed = [ticket([ACCOUNT])[0] for _ in range(20)]
        rows["at-capacity"] = post([ACCOUNT], "?async=true")
        rows["in-progress"] = snapshot(delayed[0], terminal=False)
        assert rows["in-progress"][1]["data"]["status"] == "running"
    finally:
        g.sql(app, "BEGIN; DROP VIEW accounts; ALTER TABLE accounts_batch_fixture RENAME TO accounts; COMMIT")
    for id_ in delayed:
        assert snapshot(id_)[1]["data"]["failed"] == 1
    rows["capacity-released"] = snapshot(ticket([MISSING])[0])
    rows["account-unchanged"] = (before == unchanged())
    assert rows["account-unchanged"]
    assert not g.call("stop", app).get("Error") and not g.call("spawn", app).get("Error")
    for _ in range(150):
        if g.call("http", app, Method="GET", Path="/health").get("Status") == 200:
            break
        time.sleep(0.15)
    rows["restart-lookup"] = get(held, g.login(app))
    assert rows["restart-lookup"][0] == 404
    return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("--baseline", action="store_true")
    args = parser.parse_args()
    result = {app: run(app, args.baseline) for app in ("vreference", "latest")}
    args.output.write_text(json.dumps(result, indent=2, ensure_ascii=False)+"\n")
    if not args.baseline:
        diff = [k for k, v in result["vreference"].items() if result["latest"].get(k) != v]
        assert not diff, diff
    print(len(result["latest"]), "cases per process")
