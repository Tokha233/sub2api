"""Seed paired isolated databases with deterministic endpoint and zero-output charges."""

import json
import subprocess
import sys
from functools import cache
from pathlib import Path

import guest_client as g
from capture_dashboard_scope_queries import acknowledge_local_fixture
from checkout_fixture import success

APPS = ("vreference", "latest")
ROWS = [
    # owner, endpoint, input, output, creation, read, standard, billed
    ("member", "/v1/alpha", 100, 25, 20, 80, 4, 2),
    ("member", "/v1/alpha", 40, 0, 0, 10, 12, 6),
    ("member", "/v1/beta", 40, 5, 0, 10, 6, 3),
    ("peer", "/v1/peer", 4000, 100, 20, 80, 120, 60),
]


@cache
def identity(app, role):
    email = "operator@example.test" if role == "admin" else f"chart-{role}@example.test"
    credentials = {"email": email, "password": (g.GUEST / "synthetic-pass").read_text()}
    if (
        role != "admin"
        and g.sql(app, f"SELECT COUNT(*) FROM users WHERE email='{email}'") == "0"
    ):
        success(
            app,
            "POST",
            "/api/v1/admin/users",
            identity(app, "admin")["access_token"],
            {**credentials, "role": "user"},
        )
    return success(app, "POST", "/api/v1/auth/login", data=credentials)


def seed(app):
    status = g.call("status")
    command = subprocess.check_output(
        ["ps", "-p", str(status["pid"]), "-o", "command="], text=True
    )
    assert (
        status["ready"]
        and "-nic none" in command
        and str(g.GUEST / "guest.cpio.gz") in command
    )
    assert app in APPS and g.sql(app, "select current_database()") == "app_" + app
    acknowledge_local_fixture(app)
    users = {
        role: int(identity(app, role)["user"]["id"]) for role in ("member", "peer")
    }
    sql = [
        "BEGIN",
        """INSERT INTO accounts(id,name,platform,type,credentials,status,schedulable)
        VALUES(852540,'Local chart ledger','openai','apikey','{}','active',false) ON CONFLICT (id) DO NOTHING""",
    ]
    keys = {"member": 852540, "peer": 852541}
    for role, uid in users.items():
        sql.append(f"""INSERT INTO api_keys(id,user_id,key,name,status)
            VALUES({keys[role]},{uid},'inert-chart-{role}','Chart {role}','disabled') ON CONFLICT (id) DO NOTHING""")
    for i, (role, endpoint, ip, op, create, read, cost, billed) in enumerate(ROWS):
        sql.append(f"""INSERT INTO usage_logs(id,user_id,api_key_id,account_id,request_id,model,requested_model,
            inbound_endpoint,upstream_endpoint,input_tokens,output_tokens,cache_creation_tokens,cache_read_tokens,
            total_cost,actual_cost,account_stats_cost,account_rate_multiplier,created_at)
            VALUES({852540 + i},{users[role]},{keys[role]},852540,'chart-row-{i}','chart-model','chart-model',
            '{endpoint}','/upstream/fixture',{ip},{op},{create},{read},{cost},{billed},{billed},1,
            current_date+interval '1 minute') ON CONFLICT (id) DO NOTHING""")
    g.sql(app, ";\n".join([*sql, "COMMIT"]))
    assert (
        g.sql(
            app,
            f"SELECT COUNT(*), SUM(actual_cost), SUM(actual_cost) FILTER (WHERE output_tokens>0) FROM usage_logs WHERE user_id={users['member']}",
        )
        == "3|11.0000000000|5.0000000000"
    )


def inspect(app):
    token = identity(app, "member")["access_token"]
    date = g.sql(app, "select current_date")
    query = f"?start_date={date}&end_date={date}&timezone=UTC"
    stats = success(app, "GET", "/api/v1/usage/stats" + query, token)
    trend = success(
        app,
        "GET",
        "/api/v1/usage/dashboard/snapshot-v2"
        + query
        + "&include_trend=true&include_model_stats=false&include_group_stats=true",
        token,
    )["trend"]
    assert len(trend) == 1
    costs = [
        "cost",
        "actual_cost",
        "cost_including_zero_output",
        "actual_cost_including_zero_output",
    ]
    assert [trend[0][k] for k in costs] == [10, 5, 22, 11], trend
    endpoints = sorted(stats["endpoints"], key=lambda e: e["endpoint"])
    assert [e["endpoint"] for e in endpoints] == ["/v1/alpha", "/v1/beta"], endpoints
    assert [[e[k] for k in costs] for e in endpoints] == [
        [4, 2, 16, 8],
        [6, 3, 6, 3],
    ], endpoints
    assert [e["total_tokens"] for e in endpoints] == [275, 55], endpoints
    return {"trend": trend, "endpoints": endpoints}


if __name__ == "__main__":
    result = {}
    for app in APPS:
        seed(app)
        result[app] = inspect(app)
    assert result[APPS[0]] == result[APPS[1]]
    Path(sys.argv[1]).write_text(json.dumps(result, indent=2) + "\n")
