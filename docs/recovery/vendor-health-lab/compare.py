"""Compare vendor authorization and persisted manual holds in a fresh zero-NIC guest."""
import argparse
import json
import hashlib
from datetime import datetime
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "payment-return-lab"))
import guest_client as g
from checkout_fixture import acknowledge_local_fixture, api, success

ACCOUNT = 855020


def setup(app):
    acknowledge_local_fixture(app)
    password = (g.GUEST / "synthetic-pass").read_text()

    def login(email, path):
        return success(app, "POST", "/api/v1/" + path, data={
            "email": email, "password": password,
        })["access_token"]

    admin = login("operator@example.test", "auth/login")
    tokens = {"anonymous": "", "admin": admin}
    ids = {}
    for label in ("owner", "peer", "member"):
        email = f"account-maintenance-{label}@example.test"
        vendor = label != "member"
        table = "vendors" if vendor else "users"
        if g.sql(app, f"SELECT count(*) FROM {table} WHERE email='{email}'") == "0":
            success(app, "POST", "/api/v1/admin/" + table, admin, {
                "email": email, "username": label, "password": password,
            })
        tokens[label] = login(email, "vendor/auth/login" if vendor else "auth/login")
        ids[label] = int(g.sql(app, f"SELECT id FROM {table} WHERE email='{email}'"))
    owner = ids["owner"]
    g.sql(app, f"""BEGIN;
        INSERT INTO accounts(id,name,platform,type,credentials,extra,status,schedulable,error_message)
        VALUES({ACCOUNT},'manual hold fixture','openai','apikey','{{}}','{{}}','error',false,'maintenance')
        ON CONFLICT DO NOTHING;
        INSERT INTO vendor_account_bindings(vendor_id,account_id) VALUES({owner},{ACCOUNT}) ON CONFLICT DO NOTHING;
        INSERT INTO vendor_account_metadata(account_id,vendor_id,review_status)
        VALUES({ACCOUNT},{owner},'approved') ON CONFLICT DO NOTHING;
        INSERT INTO vendor_self_service_policies(vendor_id) VALUES({owner}) ON CONFLICT DO NOTHING;
        COMMIT""")
    return owner, tokens


def snapshot(app):
    return json.loads(g.sql(app, f"""SELECT jsonb_build_object(
        'account',to_jsonb(a),
        'audit',(SELECT count(*) FROM vendor_audit_logs WHERE resource_id=a.id),
        'binding',(SELECT to_jsonb(b) FROM vendor_account_bindings b WHERE account_id=a.id),
        'review',(SELECT to_jsonb(m) FROM vendor_account_metadata m WHERE account_id=a.id))
        FROM accounts a WHERE a.id={ACCOUNT}"""))


def vendor_cases(app, owner, tokens):
    rows = {}
    cases = [
        ("anonymous", "anonymous", ACCOUNT, True, True, "approved"),
        ("admin", "admin", ACCOUNT, True, True, "approved"),
        ("member", "member", ACCOUNT, True, True, "approved"),
        ("owner", "owner", ACCOUNT, True, True, "approved"),
        ("peer", "peer", ACCOUNT, True, True, "approved"),
        ("missing", "owner", ACCOUNT+1, True, True, "approved"),
        ("invalid", "owner", "bad", True, True, "approved"),
        ("retired", "owner", ACCOUNT, True, True, "retired"),
        ("disabled-policy", "owner", ACCOUNT, False, True, "approved"),
        ("disabled-policy-invalid", "owner", "bad", False, True, "approved"),
        ("suspended", "owner", ACCOUNT, True, False, "approved"),
        ("suspended-disabled-policy", "owner", ACCOUNT, False, False, "approved"),
    ]
    for label, role, target, enabled, active, review in cases:
        status = "active" if active else "suspended"
        g.sql(app, f"""BEGIN;
            UPDATE vendor_self_service_policies SET can_recover_account_state={enabled} WHERE vendor_id={owner};
            UPDATE vendors SET status='{status}' WHERE id={owner};
            UPDATE vendor_account_metadata SET review_status='{review}' WHERE account_id={ACCOUNT};
            COMMIT""")
        before = snapshot(app)
        code, body = api(app, "POST", f"/api/v1/vendor/accounts/{target}/clear-error", tokens[role], {})
        rows[label] = {"status": code, "body": body, "unchanged": before == snapshot(app)}
    g.sql(app, f"""UPDATE vendor_self_service_policies SET can_recover_account_state=true WHERE vendor_id={owner};
        UPDATE vendors SET status='active' WHERE id={owner}""")
    return rows


def clock(app):
    return datetime.fromisoformat(g.sql(app, "SELECT clock_timestamp()"))


def checked_probe(app, account, start, stored, response):
    # Both persisted and returned values were compared before normalization.
    stamp = datetime.fromisoformat(stored["extra"]["account_health"]["last_success_at"])
    assert start <= stamp <= clock(app), account
    for fields in (stored, response):
        fields["extra"]["account_health"]["last_success_at"] = "<within request>"


def recovery_cases(app, admin):
    rows = {}
    for status in ("active", "error", "disabled"):
        for marked in (False, True):
            for state, lock in (("manual_disabled", True), ("manual_disabled", False), ("suspect", True),
                                ("healthy", False)):
                if state == "healthy" and status != "active":
                    continue
                health = json.dumps({"state": state, "manual_lock": lock})
                overload = "'2024-01-01'" if marked else "NULL"
                g.sql(app, f"""UPDATE accounts SET status='{status}', schedulable=false, error_message='maintenance',
                    overload_until={overload}, extra=jsonb_build_object('account_health','{health}'::jsonb),
                    updated_at='2020-01-01' WHERE id={ACCOUNT}""")
                before = snapshot(app)
                start = clock(app)
                code, body = api(app, "POST", f"/api/v1/admin/accounts/{ACCOUNT}/recover-state", admin, {})
                after = snapshot(app)
                data = body.get("data") or {}
                fields = ("status", "schedulable", "error_message", "extra")
                label = f"{status}/{state}/{lock}/{marked}"
                rows[label] = {
                    "status": code, "unchanged": before == after,
                    "reply": {k: data.get(k) for k in fields},
                    "stored": {k: after["account"][k] for k in fields},
                    "overload_present": after["account"]["overload_until"] is not None,
                    "updated": before["account"]["updated_at"] != after["account"]["updated_at"],
                    "audit_change": after["audit"] - before["audit"],
                }
                row = rows[label]
                assert row["reply"] == row["stored"]
                if row["stored"]["extra"]["account_health"].get("last_success_at"):
                    checked_probe(app, label, start, row["stored"], row["reply"])
    return rows


def version_cases(app, admin):
    credentials = {"beta": 1, "fixture": "local <revision>"}
    encoded = json.dumps(credentials, sort_keys=True, separators=(",", ":"))
    escaped = encoded.replace("<", r"\u003c").replace(">", r"\u003e")
    current = hashlib.sha256(escaped.encode()).hexdigest()
    rows = {}
    for label, version in (("current", current), ("stale", "older-fixture"), ("legacy", "")):
        health = {"state": "suspect", "credentials_version": version, "successful_probes": 4,
                  "failure_score": 3, "consecutive_failures": 2, "failure_reason": "local maintenance",
                  "first_failure_at": "2020-01-01T01:00:00Z", "recovery_probes": 5,
                  "last_probe_kind": "local", "recovery_attempts": 3}
        g.sql(app, f"""UPDATE accounts SET status='error',schedulable=true,error_message='local maintenance',
            overload_until=NULL, credentials='{encoded}', extra=jsonb_build_object(
            'fixture',true,'account_health','{json.dumps(health)}'::jsonb),updated_at='2020-01-01'
            WHERE id={ACCOUNT}""")
        before = snapshot(app)
        start = clock(app)
        code, body = api(app, "POST", f"/api/v1/admin/accounts/{ACCOUNT}/recover-state", admin, {})
        after = snapshot(app)
        stored = {k: after["account"][k] for k in ("status", "schedulable", "error_message", "extra")}
        reply = {k: body["data"][k] for k in stored}
        assert stored == reply
        if stored["extra"]["account_health"].get("last_success_at"):
            checked_probe(app, label, start, stored, reply)
        rows[label] = {"status": code, "unchanged": before == after, "account": stored}
    return rows


def run(app):
    owner, tokens = setup(app)
    return {
        "vendor": vendor_cases(app, owner, tokens),
        "recovery": recovery_cases(app, tokens["admin"]),
        "versions": version_cases(app, tokens["admin"]),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("--baseline", action="store_true")
    args = parser.parse_args()
    results = {app: run(app) for app in ("vreference", "latest")}
    args.output.write_text(json.dumps(results, sort_keys=True, indent=2) + "\n")
    reference = results["vreference"]
    for kind, row in reference["vendor"].items():
        assert row["unchanged"], kind
    for label, row in reference["recovery"].items():
        status, state, lock, marked = label.split("/")
        control = state == "healthy" and marked == "True"
        assert row["status"] == 200 and row["unchanged"] == (not control), label
        assert row["overload_present"] == (marked == "True" and not control), label
    for label, row in reference["versions"].items():
        assert row["status"] == 200 and row["unchanged"] == (label == "stale"), label
        if label != "stale":
            health = row["account"]["extra"]["account_health"]
            assert health["state"] == "probation" and health["successful_probes"] == 5
            assert health["recovery_attempts"] == 3 and health["failure_reason"] == "local maintenance"
            assert row["account"]["status"] == "active"
    if not args.baseline:
        assert results["latest"] == reference, args.output
