"""Exercise administrator time filters against records at fractional and DST boundaries."""

import json
import sys
from pathlib import Path
from urllib.parse import urlencode

import guest_client as g
from chart_ledger import APPS, identity

TIMES = [
    "2026-03-08T04:59:59Z",
    "2026-03-08T05:00:00Z",
    "2026-03-08T06:30:00.000Z",
    "2026-03-08T06:30:00.499Z",
    "2026-03-08T06:30:00.500Z",
    "2026-03-08T06:30:00.999Z",
    "2026-03-08T06:30:01.000Z",
    "2026-03-08T06:30:01.499Z",
    "2026-03-08T06:30:01.500Z",
    "2026-03-09T03:59:59Z",
    "2026-03-09T04:00:00Z",
    "2026-11-01T04:00:00Z",
    "2026-11-02T04:59:59Z",
    "2026-11-02T05:00:00Z",
]
CASES = [
    ("spring-day", "2026-03-08", "2026-03-08"),
    ("fall-day", "2026-11-01", "2026-11-01"),
    ("any-offset", "2026-03-08T14:30:00+08:00", "2026-03-08T14:30:00+08:00"),
    ("minute", "2026-03-08T01:30", "2026-03-08T01:30"),
    ("second", "2026-03-08T01:30:00", "2026-03-08T01:30:00"),
    ("fraction", "2026-03-08T01:30:00.500", "2026-03-08T01:30:00.500"),
    ("microsecond", "2026-03-08T06:30:00.999999Z", "2026-03-08T06:30:00.999999Z"),
    ("mixed", "2026-03-08", "2026-03-08T01:29:59"),
    ("trim", " 2026-03-08T01:30 ", " 2026-03-08T01:30 "),
    ("reverse", "2026-03-08T01:31", "2026-03-08T01:30"),
    ("bad-start", "no", "2026-03-08"),
    ("bad-end", "2026-03-08", "no"),
    ("space", "2026-03-08 01:30:00", "2026-03-08 01:30:00"),
    ("only-start", "no", ""),
    ("only-end", "", "no"),
]
PATHS = {
    "/admin/usage": "total",
    "/admin/usage/stats": "total_requests",
    "/admin/dashboard/trend": "trend",
    "/admin/dashboard/models": "models",
    "/admin/dashboard/groups": "groups",
    "/admin/dashboard/user-breakdown": "users",
    "/admin/dashboard/snapshot-v2": "trend",
    "/usage": "total",
    "/usage/stats": "total_requests",
}


def seed_bounds(app):
    uid = int(identity(app, "peer")["user"]["id"])
    statements = []
    for i, ts in enumerate(TIMES):
        statements.append(f"""INSERT INTO usage_logs(id,user_id,api_key_id,account_id,request_id,model,requested_model,
            inbound_endpoint,input_tokens,output_tokens,total_cost,actual_cost,created_at)
            VALUES({852600 + i},{uid},852541,852540,'chart-time-{i}','chart-time','chart-time','/chart/time',1,1,1,1,'{ts}')
            ON CONFLICT (id) DO NOTHING""")
    g.sql(app, "BEGIN; " + "; ".join(statements) + "; COMMIT")


def measure(app):
    seed_bounds(app)
    token = identity(app, "admin")["access_token"]
    results = {}
    for name, start, end in CASES:
        row = {}
        for path, key in PATHS.items():
            q = {
                "start_date": start,
                "end_date": end,
                "timezone": "America/New_York",
                "model": "chart-time",
                "endpoint": "/chart/time",
                "include_trend": "true",
                "include_stats": "false",
                "include_model_stats": "false",
                "include_group_stats": "false",
                "nocache": 1,
            }
            code, body, err = g.request(
                app, "/api/v1" + path + "?" + urlencode(q), token=token
            )
            assert not err, err
            if code != 200:
                row[path] = {"status": code, "message": body["message"]}
                continue
            data = body["data"]
            value = data.get(key)
            if isinstance(value, list):
                count = sum(r["requests"] for r in value)
            elif key == "trend" and path.endswith("snapshot-v2") and key not in data:
                count = 0
            elif isinstance(value, int):
                count = value
            else:
                raise AssertionError((path, key, data.keys()))
            row[path] = {
                "status": code,
                "count": count,
                "present": key in data,
                **{k: data[k] for k in ("start_date", "end_date") if k in data},
            }
            if path == "/admin/usage":
                row[path]["record_ids"] = sorted(item["id"] for item in data["items"])
        results[name] = row
    # Independent row IDs distinguish windows with equal counts but different charges.
    expected = {
        "spring-day": list(range(1, 10)),
        "fall-day": [11, 12],
        "any-offset": [2, 3, 4, 5],
        "minute": [2, 3, 4, 5],
        "second": [2, 3, 4, 5],
        "fraction": [4, 5, 6, 7],
        "microsecond": [6, 7, 8],
        "mixed": [1],
        "trim": [2, 3, 4, 5],
        "reverse": [],
    }
    for case, offsets in expected.items():
        assert results[case]["/admin/usage"]["record_ids"] == [
            852600 + i for i in offsets
        ]
        assert results[case]["/admin/usage/stats"]["count"] == len(offsets)
    return results


if __name__ == "__main__":
    out = Path(sys.argv[1])
    result = {}
    for app in sys.argv[2:] or APPS:
        result[app] = measure(app)
        out.write_text(json.dumps(result, indent=2) + "\n")
    if len(result) == 2:
        assert result["vreference"] == result["latest"]
