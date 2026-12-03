"""Compare vendor quota cards, display caches, audit records and ownership in the offline guest."""

import json
import sys
from pathlib import Path

import guest_client as guest
from checkout_fixture import acknowledge_local_fixture, api, success


def setup(app, label):
    acknowledge_local_fixture(app)
    admin = guest.login(app)
    password = (guest.GUEST / "synthetic-pass").read_text()
    ids = {}
    roles = {"admin": admin, "anonymous": ""}
    for role in ("owner", "peer"):
        email = f"quota-{role}-{label}@example.test"
        vendor = success(
            app,
            "POST",
            "/api/v1/admin/vendors",
            admin,
            dict(
                email=email, username="quota " + role + " " + label, password=password
            ),
        )
        ids[role] = int(vendor["id"])
        roles[role] = success(
            app,
            "POST",
            "/api/v1/vendor/auth/login",
            data=dict(email=email, password=password),
        )["access_token"]
    member = dict(email=f"quota-member-{label}@example.test", password=password)
    success(app, "POST", "/api/v1/admin/users", admin, {**member, "role": "user"})
    roles["member"] = success(app, "POST", "/api/v1/auth/login", data=member)[
        "access_token"
    ]
    accounts = {}
    for index, (name, platform, kind, owner, review) in enumerate(
        [
            ("openai", "openai", "oauth", "owner", "approved"),
            ("grok", "grok", "oauth", "owner", "approved"),
            ("wrong-type", "openai", "apikey", "owner", "approved"),
            ("retired", "openai", "oauth", "owner", "retired"),
            ("other", "openai", "oauth", "peer", "approved"),
            ("no-data", "openai", "oauth", "owner", "approved"),
            ("cn", "kimi", "apikey", "owner", "approved"),
        ]
    ):
        n = 851400 + index
        creds = (
            {}
            if name == "no-data"
            else {
                "access_token": "quota-fixture-only",
                "expires_at": "2099-01-01T00:00:00Z",
                "refresh_token": "unused-fixture",
                "chatgpt_account_id": "quota-fixture-account",
                "base_url": "https://billing-fixture.test",
            }
        )
        guest.sql(
            app,
            f"""BEGIN;
            INSERT INTO accounts(id,name,platform,type,credentials,extra,status,schedulable)
            VALUES({n},'quota sample','{platform}','{kind}','{json.dumps(creds)}','{{"fixture_marker":true}}','active',false);
            INSERT INTO vendor_account_bindings(vendor_id,account_id) VALUES({ids[owner]},{n});
            INSERT INTO vendor_account_metadata(account_id,vendor_id,review_status) VALUES({n},{ids[owner]},'{review}');
            COMMIT;""",
        )
        accounts[name] = n
    uid = int(
        guest.sql(
            app, f"SELECT id FROM users WHERE email='quota-member-{label}@example.test'"
        )
    )
    guest.sql(
        app,
        f"""INSERT INTO api_keys(id,user_id,key,name,status)
        VALUES(851430,{uid},'inert-ledger-fixture','quota test ledger','disabled')""",
    )
    for seq, (
        account,
        age,
        input_tokens,
        output_tokens,
        standard,
        charged,
        account_base,
        multiplier,
    ) in enumerate(
        [
            ("grok", 1, 100, 40, 4, 3, "2", 1.5),
            ("grok", 2, 20, 0, 6, 4, "5", 2),
            ("grok", 12, 60, 12, 8, 6, "NULL", 0.5),
            ("grok", 50, 1000, 100, 90, 80, "70", 1),
            ("other", 1, 1000, 100, 90, 80, "70", 1),
        ]
    ):
        guest.sql(
            app,
            f"""INSERT INTO usage_logs(user_id,api_key_id,account_id,request_id,model,input_tokens,
                output_tokens,total_cost,actual_cost,account_stats_cost,account_rate_multiplier,created_at)
            VALUES({uid},851430,{accounts[account]},'fixture-quota-{seq}','fixture-model',
                {input_tokens},{output_tokens},{standard},{charged},{account_base},{multiplier},now()-interval '{age} days')""",
        )
    return roles, ids, accounts


def fixture(app, mode=None):
    if mode is not None:
        r = guest.call("quota-sample", app, Payload=mode)
        assert not r.get("Error"), r["Error"]
    else:
        r = guest.call("quota-sample-receipt", app)
        assert not r.get("Error")
        return json.loads(r["Text"])


def quota(app, operation, identifier, token):
    provider, kind = operation.split("/")
    method = "GET" if kind == "read" else "POST"
    path = f"/api/v1/vendor/{provider}/accounts/{identifier}/quota"
    if method == "POST":
        path += "/refresh"
    return api(app, method, path, token)


def snapshots(app, account):
    return json.loads(guest.sql(app, f"SELECT extra FROM accounts WHERE id={account}"))


def audit(app, target):
    return json.loads(
        guest.sql(
            app,
            f"""SELECT coalesce(jsonb_agg(jsonb_build_object(
        'action',action,'resource',resource_type,'id',resource_id,'vendor_id',vendor_id,'metadata',metadata)
        ORDER BY id),'[]'::jsonb) FROM vendor_audit_logs WHERE resource_id={target}
        AND action='account.openai_quota.refresh'""",
        )
    )


def exercise(app, label):
    from datetime import datetime
    import time

    roles, ids, accounts = setup(app, label)
    records = {}
    origin_time = float(guest.sql(app, "SELECT extract(epoch from now())"))
    key_count = "GET /backend-api/wham/usage"
    key_detail = "GET /backend-api/wham/rate-limit-reset-credits"

    def stable(value, key=""):
        if key in (
            "fetched_at",
            "updated_at",
            "weekly_updated_at",
            "monthly_updated_at",
        ):
            seconds = (
                value
                if isinstance(value, int)
                else datetime.fromisoformat(value.replace("Z", "+00:00")).timestamp()
            )
            assert abs(seconds - origin_time) < 300, (key, value)
            return "<observation-time>"
        if isinstance(value, dict):
            return {k: stable(v, k) for k, v in value.items()}
        if isinstance(value, list):
            return [stable(x) for x in value]
        return value

    def record(name, op, role, target, expected, mode="normal", detail=None):
        n = accounts.get(target, target)
        fixture(app, mode)
        status, body = quota(app, op, n, roles[role])
        assert status == expected, (app, name, status, body)
        receipt = fixture(app)
        if name == "paid-grok":
            # The optional model discovery runs after the two billing reads.
            for _ in range(60):
                if receipt.get("GET /v1/models"):
                    break
                time.sleep(0.05)
                receipt = fixture(app)
            assert receipt == {
                "GET /v1/billing": 1,
                "GET /v1/billing?format=credits": 1,
                "GET /v1/models": 1,
            }, receipt
        elif detail is not None:
            count = {key_count: 1}
            if detail:
                count[key_detail] = 1
            assert receipt == count, (app, name, receipt, count)
        else:
            assert not receipt, (app, name, receipt)
        assert "quota-fixture-only" not in json.dumps(body)
        records[name] = {
            "status": status,
            "body": stable(body),
            "fixture_calls": receipt,
        }
        return body.get("data", body)

    for op, provider in [
        ("openai/read", "openai"),
        ("openai/refresh", "openai"),
        ("grok/read", "grok"),
    ]:
        for role, status in [("anonymous", 401), ("member", 403), ("admin", 403)]:
            record(op + "/" + role, op, role, provider, status)
        for labelname, role, target, status in [
            ("peer", "peer", provider, 404),
            ("unbound", "owner", 980001, 404),
            ("retired", "owner", "retired", 409),
            ("bad-id", "owner", "sample", 400),
            ("zero-id", "owner", 0, 400),
            ("wrong-type", "owner", "wrong-type", 400),
            (
                "wrong-platform",
                "owner",
                "grok" if provider == "openai" else "openai",
                400,
            ),
        ]:
            record(op + "/" + labelname, op, role, target, status)
    assert not audit(app, accounts["openai"])
    policy_path = "/api/v1/admin/vendors/" + str(ids["owner"]) + "/self-service-policy"
    base = success(app, "GET", policy_path, roles["admin"])
    for state, delta in [
        ("no-test", {"can_test_accounts": False}),
        ("platform-denied", {"allowed_platforms": ["kimi"]}),
        ("type-denied", {"allowed_account_types": ["apikey"]}),
    ]:
        saved = success(app, "PUT", policy_path, roles["admin"], {**base, **delta})
        assert all(saved[k] == v for k, v in delta.items())
        for op, provider in [
            ("openai/read", "openai"),
            ("openai/refresh", "openai"),
            ("grok/read", "grok"),
        ]:
            record(op + "/" + state, op, "owner", provider, 403)
    success(app, "PUT", policy_path, roles["admin"], base)
    assert not audit(app, accounts["openai"])
    state = lambda: snapshots(app, accounts["openai"])
    cached = lambda: {
        k: v
        for k, v in state().items()
        if k.startswith("codex_") and k.endswith("_snapshot")
    }
    assert cached() == {}
    record("missing-account-data", "openai/read", "owner", "no-data", 400)
    data = record("paid-grok", "grok/read", "owner", "grok", 200)
    assert (
        data["billing"]["usage_percent"] == 31.25
        and data["billing"]["monthly_limit_cents"] == 25000
    )
    fields = (
        "requests",
        "tokens",
        "cost",
        "standard_cost",
        "user_cost",
        "cost_including_zero_output",
        "standard_cost_including_zero_output",
        "user_cost_including_zero_output",
    )
    for window, expected in [
        ("local_usage_7d", (2, 160, 3, 4, 3, 13, 10, 7)),
        ("local_usage_monthly", (3, 232, 7, 12, 9, 17, 18, 13)),
    ]:
        assert tuple(data[window][field] for field in fields) == expected, (
            window,
            data[window],
        )
    stored = snapshots(app, accounts["grok"])
    assert (
        data["billing"] in stored.values()
        and data["persisted"]
        and not data["reset_supported"]
    )
    records["paid-grok"]["stored_billing"] = stable(data["billing"])
    read = record("zero-read", "openai/read", "owner", "openai", 200, detail=False)
    assert (
        read["credits"]["balance"] == "17.625"
        and read["rate_limit"]["primary_window"]["used_percent"] == 37.5
    )
    assert cached() == {} and not audit(app, accounts["openai"])
    record(
        "trimmed-id",
        "openai/read",
        "owner",
        "%20" + str(accounts["openai"]) + "%20",
        200,
        detail=False,
    )
    denied = record(
        "invalid-json", "openai/read", "owner", "openai", 502, "invalid-payload", False
    )
    assert denied["reason"] == "OPENAI_QUOTA_DECODE_FAILED"
    empty = record(
        "count-not-reported",
        "openai/read",
        "owner",
        "openai",
        200,
        "omitted-count",
        False,
    )
    assert "rate_limit_reset_credits" not in empty
    outcomes = [
        ("zero", "normal", True, "17.625", False),
        ("detailed", "detailed", True, "42.125", True),
        ("partial", "partial", False, "9.875", True),
        ("unknown", "unknown", True, None, False),
    ]
    for idx, (name, mode, complete, balance, detail) in enumerate(outcomes, 1):
        before = cached()
        result = record(
            "refresh-" + name, "openai/refresh", "owner", "openai", 200, mode, detail
        )
        after = cached()
        assert (
            result["credits_cache_persisted"] and result["cache_persisted"] == complete
        )
        credit = after["codex_credits_snapshot"]
        assert credit["fetched_at"] == result["fetched_at"]
        if balance is None:
            assert credit.get("credits") is None and result.get("credits") is None
        else:
            assert (
                credit["credits"] == result["credits"]
                and credit["credits"]["balance"] == balance
            )
        reset = after["codex_reset_credit_snapshot"]
        if complete:
            assert reset == result["rate_limit_reset_credits"], (name, reset, result)
        else:
            assert reset == before["codex_reset_credit_snapshot"]
        rows = audit(app, accounts["openai"])
        assert len(rows) == idx and rows[-1] == dict(
            id=accounts["openai"],
            action="account.openai_quota.refresh",
            resource="account",
            vendor_id=ids["owner"],
            metadata={"credits_cache_persisted": True, "cache_persisted": complete},
        )
        records["refresh-" + name].update(cache=stable(after), audit=rows[-1])
    before = cached()
    audits = audit(app, accounts["openai"])
    error = record(
        "upstream-unavailable",
        "openai/refresh",
        "owner",
        "openai",
        502,
        "unavailable",
        False,
    )
    assert (
        error["reason"] == "OPENAI_QUOTA_UPSTREAM_ERROR"
        and cached() == before
        and audit(app, accounts["openai"]) == audits
    )
    assert snapshots(app, accounts["other"])["fixture_marker"] and not audit(
        app, accounts["other"]
    )
    # Read the same cards after a cold start with the alternate configured detail policy.
    guest.sql(
        app,
        "INSERT INTO settings(key,value) VALUES('codex_wire_enabled','false') ON CONFLICT(key) DO UPDATE SET value=excluded.value",
    )
    assert not guest.call("stop", app).get("Error") and not guest.call(
        "spawn", app
    ).get("Error")
    for _ in range(140):
        if guest.call("http", app, Method="GET", Path="/health")["Status"] == 200:
            break
        time.sleep(0.2)
    assert cached() == before and audit(app, accounts["openai"]) == audits
    result = record(
        "alternate-zero", "openai/read", "owner", "openai", 200, "normal", True
    )
    assert result["rate_limit_reset_credits"]["available_count"] == 0
    empty = record(
        "alternate-omitted",
        "openai/read",
        "owner",
        "openai",
        200,
        "omitted-count",
        True,
    )
    assert empty["rate_limit_reset_credits"]["available_count"] == 0
    return records


if __name__ == "__main__":
    dest = Path(sys.argv[1])
    label = sys.argv[2]
    assert label.isascii() and label.isalnum() and len(label) < 16
    both = {}
    for app in ("vreference", "latest"):
        both[app] = exercise(app, label)
        dest.write_text(json.dumps(both, indent=2) + "\n")
    assert both["vreference"] == both["latest"], [
        k for k, v in both["vreference"].items() if v != both["latest"].get(k)
    ]
