"""Compare model dimensions and spending ranks against a deterministic local ledger."""

import json
import sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlencode

import guest_client as guest
from checkout_fixture import acknowledge_local_fixture, api

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "usage-charts-lab"))
from chart_ledger import APPS, identity

# role, requested, upstream, input, output, standard, billed, account basis, multiplier, billing mode, images.
ROWS = [
    ("member", "alpha", "red", 10, 2, 6, 3, 2, 1.5, "token", 0),
    ("member", "alpha", "red", 8, 0, 10, 5, 4, 2, "token", 0),
    ("member", "beta", "blue", 9, 1, 2, 1, 1, 0.5, "token", 0),
    ("peer", "alpha", "blue", 20, 4, 12, 6, 8, 0.5, "token", 0),
    ("peer", "beta", "red", 9, 0, 4, 2, None, 1, "token", 0),
    ("residual", "beta", "red", 7, 0, 8, 4, 3, 2, "token", 0),
    ("member", "", "", 2, 0, 5, 2, None, 0.5, "per_request", 0),
    ("peer", "beta", "blue", 2, 0, 2, 1, 2, 1, "token", 1),
]
ROLES = ("member", "peer", "residual")
KEYS = {role: 853620 + i for i, role in enumerate(ROLES)}
MODELS = "/api/v1/admin/dashboard/models"
DETAIL = "/api/v1/admin/dashboard/user-breakdown"
RANK = "/api/v1/admin/dashboard/users-ranking"
MEMBER = "/api/v1/usage/dashboard/models"


def seed(app):
    # checkout_fixture validates the isolated guest process and its loopback-only topology.
    assert guest.sql(app, "SELECT current_database()") == "app_" + app
    acknowledge_local_fixture(app)
    ids = {role: int(identity(app, role)["user"]["id"]) for role in ROLES}
    statements = [
        "BEGIN",
        """INSERT INTO accounts(id,name,platform,type,credentials,status,schedulable)
        VALUES(853620,'Model ledger','openai','apikey','{}','active',false) ON CONFLICT (id) DO NOTHING""",
    ]
    for role, uid in ids.items():
        statements.append(f"""INSERT INTO api_keys(id,user_id,key,name,status)
            VALUES({KEYS[role]},{uid},'inert-model-ledger-{role}','Model {role}','disabled') ON CONFLICT(id) DO NOTHING""")
    for i, (role, req, up, ip, op, std, actual, basis, mult, mode, images) in enumerate(
        ROWS
    ):
        statements.append(f"""INSERT INTO usage_logs(id,user_id,api_key_id,account_id,request_id,model,requested_model,upstream_model,
        input_tokens,output_tokens,cache_creation_tokens,cache_read_tokens,total_cost,actual_cost,account_stats_cost,
        account_rate_multiplier,billing_mode,image_count,image_size,created_at) VALUES({853620 + i},{ids[role]},{KEYS[role]},853620,
        'model-ledger-{i}','fallback','{req}','{up}',{ip},{op},{i},{2 * i},{std},{actual},{"NULL" if basis is None else basis},
        {mult},'{mode}',{images},CASE WHEN {images}>0 THEN '1K' END,current_date+interval '1 minute') ON CONFLICT(id) DO NOTHING""")
    guest.sql(app, "; ".join([*statements, "COMMIT"]))
    assert (
        guest.sql(
            app,
            "SELECT COUNT(*),SUM(actual_cost)::int FROM usage_logs WHERE account_id=853620",
        )
        == "8|24"
    )
    return ids


def dimension(row, source):
    requested, upstream = row[1] or "fallback", row[2] or "fallback"
    return {
        "requested": requested,
        "upstream": upstream,
        "mapping": requested + " -> " + upstream,
    }[source]


def measures(indices):
    totals = defaultdict(float)
    for i in indices:
        _, _, _, ip, op, std, billed, base, mult, mode, images = ROWS[i]
        account = (std if base is None else base) * mult
        totals["requests"] += 1
        for k, value in [
            ("input_tokens", ip),
            ("output_tokens", op),
            ("cache_creation_tokens", i),
            ("cache_read_tokens", 2 * i),
            ("cache_tokens", 3 * i),
            ("total_tokens", ip + op + 3 * i),
        ]:
            totals[k] += value
        for k, value in [
            ("cost", std),
            ("actual_cost", billed),
            ("account_cost", account),
        ]:
            totals[k] += value if op > 0 or mode != "token" or images else 0
            totals[k + "_including_zero_output"] += value
    return totals


def inspect(app, ids):
    tokens = {role: identity(app, role)["access_token"] for role in (*ROLES, "admin")}
    date = guest.sql(app, "SELECT current_date")
    base = {"start_date": date, "end_date": date, "timezone": "UTC"}
    result = {}

    def query(label, path, role="admin", expected=200, **params):
        code, body = api(
            app, "GET", path + "?" + urlencode({**base, **params}), tokens[role]
        )
        assert code == expected, (label, code, body.get("message"))
        result[label] = (
            {"status": code, "data": body["data"]}
            if code == 200
            else {"status": code, "message": body["message"]}
        )
        return result[label].get("data")

    def check(rows, key, groups, fields):
        assert {r[key] for r in rows} == set(groups), (key, rows, groups)
        for row in rows:
            totals = measures(groups[row[key]])
            for field in fields:
                assert row[field] == totals[field], (
                    app,
                    key,
                    row[key],
                    field,
                    row[field],
                    totals[field],
                )

    charges = (
        "cost",
        "actual_cost",
        "account_cost",
        "cost_including_zero_output",
        "actual_cost_including_zero_output",
        "account_cost_including_zero_output",
    )
    modelfields = (
        "requests",
        "total_tokens",
        "input_tokens",
        "output_tokens",
        "cache_creation_tokens",
        "cache_read_tokens",
        *charges,
    )
    detailfields = (
        "requests",
        "total_tokens",
        "input_tokens",
        "output_tokens",
        "cache_tokens",
        *charges,
    )
    for source in ["requested", "upstream", "mapping"]:
        for role in ["all", "member", "peer", "residual"]:
            indices = [i for i, r in enumerate(ROWS) if role == "all" or r[0] == role]
            groups = defaultdict(list)
            for i in indices:
                groups[dimension(ROWS[i], source)].append(i)
            args = {"user_id": ids[role]} if role != "all" else {}
            rows = query(source + "-" + role, MODELS, model_source=source, **args)[
                "models"
            ]
            check(rows, "model", groups, modelfields)
            for model, chosen in groups.items():
                users = defaultdict(list)
                for i in chosen:
                    users[ids[ROWS[i][0]]].append(i)
                detail = query(
                    source + "-" + role + "-" + model,
                    DETAIL,
                    model=model,
                    model_source=source,
                    **args,
                )["users"]
                check(detail, "user_id", users, detailfields)
    for role in ROLES:
        models = query("member-models-" + role, MEMBER, role, model_source="requested")[
            "models"
        ]
        bymodel = defaultdict(list)
        for i, row in enumerate(ROWS):
            if row[0] == role:
                bymodel[dimension(row, "requested")].append(i)
        check(
            models,
            "model",
            bymodel,
            [f for f in modelfields if "account_cost" not in f],
        )
        assert all(
            "account_cost" not in r and "account_cost_including_zero_output" not in r
            for r in models
        )
        for source in ["upstream", "mapping"]:
            query(
                "member-source-" + role + source, MEMBER, role, 400, model_source=source
            )
        for path in (MODELS, DETAIL, RANK):
            query(role + path, path, role, 403)
    for owner in ["all", *ROLES]:
        indices = [i for i, r in enumerate(ROWS) if owner == "all" or r[0] == owner]
        byrole = defaultdict(list)
        for i in indices:
            byrole[ROWS[i][0]].append(i)
        expected_roles = sorted(
            byrole,
            key=lambda r: (
                -measures(byrole[r])["actual_cost"],
                -measures(byrole[r])["total_tokens"],
                ids[r],
            ),
        )
        for limit in (1, 2, 12):
            params = {} if owner == "all" else {"user_id": ids[owner]}
            data = query(f"ranking-{owner}-{limit}", RANK, limit=limit, **params)
            totals = measures(indices)
            for k in [
                "actual_cost",
                "actual_cost_including_zero_output",
                "requests",
                "tokens",
            ]:
                field = "total_tokens" if k == "tokens" else k
                assert data["total_" + k] == totals[field], (owner, k, data, totals)
            assert [r["user_id"] for r in data["ranking"]] == [
                ids[r] for r in expected_roles[:limit]
            ]
            for role, row in zip(expected_roles, data["ranking"]):
                totals = measures(byrole[role])
                for k in [
                    "actual_cost",
                    "actual_cost_including_zero_output",
                    "requests",
                    "tokens",
                ]:
                    assert row[k] == totals["total_tokens" if k == "tokens" else k]
    for source, model in [("upstream", "blue"), ("mapping", "alpha -> blue")]:
        detail = query(
            "filtered-" + source,
            DETAIL,
            model_source=source,
            model=model,
            filter_model="alpha",
            api_key_id=KEYS["peer"],
        )["users"]
        check(detail, "user_id", {ids["peer"]: [3]}, detailfields)
    return result


if __name__ == "__main__":
    out = Path(sys.argv[1])
    results = {}
    for app in APPS:
        results[app] = inspect(app, seed(app))
        out.write_text(json.dumps(results, indent=2, ensure_ascii=False) + "\n")
    assert results["vreference"] == results["latest"]
