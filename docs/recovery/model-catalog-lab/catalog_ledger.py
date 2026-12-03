"""Exercise the model catalog through admin and read-only vendor HTTP entry points."""

import json
import sys
from datetime import datetime
from functools import cache
from pathlib import Path

import guest_client as guest
from checkout_fixture import acknowledge_local_fixture, api, success

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "usage-charts-lab"))
from chart_ledger import APPS, identity

ADMIN = "/api/v1/admin/claude-openai-model-mappings"
VENDOR = "/api/v1/vendor/model-mappings"
PREFIX = "fixture-catalog-"
ALPHA = {
    "downstream_model_prefix": PREFIX + "alpha",
    "upstream_model": "Target-A",
    "account_type": "oauth",
    "effort": "high",
    "enabled": True,
}
BETA = {
    "downstream_model_prefix": PREFIX + "beta",
    "upstream_model": "Target-B",
    "account_type": "apikey",
    "effort": "",
    "enabled": False,
}


@cache
def vendor_login(app):
    email = "catalog-vendor@example.test"
    password = (guest.GUEST / "synthetic-pass").read_text()
    if (
        guest.sql(
            app,
            "SELECT count(*) FROM vendors WHERE email='catalog-vendor@example.test'",
        )
        == "0"
    ):
        success(
            app,
            "POST",
            "/api/v1/admin/vendors",
            identity(app, "admin")["access_token"],
            {"email": email, "username": "Model Catalog Vendor", "password": password},
        )
    return success(
        app,
        "POST",
        "/api/v1/vendor/auth/login",
        data={"email": email, "password": password},
    )


def comparable(row):
    created, updated = (
        datetime.fromisoformat(row[key]) for key in ("created_at", "updated_at")
    )
    assert created.tzinfo and updated.tzinfo and updated >= created
    return {k: v for k, v in row.items() if k not in ("created_at", "updated_at")}


def run(app):
    assert guest.sql(app, "select current_database()") == "app_" + app
    acknowledge_local_fixture(app)
    # Allow a repeat in this project's dedicated guest without touching unrelated rows.
    assert (
        guest.sql(
            app,
            "SELECT count(*) FROM claude_openai_model_mappings WHERE downstream_model_prefix NOT LIKE 'fixture-catalog-%'",
        )
        == "0"
    )
    guest.sql(app, "TRUNCATE claude_openai_model_mappings RESTART IDENTITY")
    auth = {
        "admin": identity(app, "admin")["access_token"],
        "member": identity(app, "member")["access_token"],
        "vendor": vendor_login(app)["access_token"],
        "guest": "",
    }
    observed = {}

    def request(label, method, path, role="admin", payload=None):
        status, body = api(app, method, path, auth[role], payload)
        data = body.get("data")
        if isinstance(data, list):
            data = [comparable(row) for row in data]
        elif isinstance(data, dict) and "updated_at" in data:
            data = comparable(data)
        observed[label] = {
            "status": status,
            "code": body.get("code"),
            "message": body.get("message"),
            "data": data,
        }
        return observed[label]

    def ok(label, method, path, role="admin", payload=None):
        reply = request(label, method, path, role, payload)
        assert reply["status"] == 200, (label, reply)
        return reply["data"]

    for role, path in [("admin", ADMIN), ("vendor", VENDOR)]:
        assert ok("empty-" + role, "GET", path, role) == []
    alpha = ok("create-alpha", "POST", ADMIN, payload=ALPHA)
    beta = ok("create-beta", "POST", ADMIN, payload=BETA)
    assert alpha == {"id": 1, **ALPHA} and beta == {"id": 2, **BETA}
    # Repeated downstream prefixes are stored separately, and omitted fields have server defaults.
    third = ok(
        "create-duplicate",
        "POST",
        ADMIN,
        payload={
            "downstream_model_prefix": ALPHA["downstream_model_prefix"],
            "upstream_model": "Alternate",
        },
    )
    assert third == {
        "id": 3,
        "downstream_model_prefix": ALPHA["downstream_model_prefix"],
        "upstream_model": "Alternate",
        "account_type": "oauth",
        "effort": "",
        "enabled": False,
    }
    for role, path in [("admin", ADMIN), ("vendor", VENDOR)]:
        assert ok("list-" + role, "GET", path, role) == [alpha, beta, third]
    change = {"upstream_model": "Alternate-2", "enabled": True}
    assert ok("partial-update", "PUT", ADMIN + "/3", payload=change) == {
        **third,
        **change,
    }
    assert ok("null-effort", "PUT", ADMIN + "/3", payload={"effort": None}) == {
        **third,
        **change,
    }
    assert ok("disable", "PUT", ADMIN + "/3", payload={"enabled": False}) == {
        **third,
        "upstream_model": "Alternate-2",
    }
    assert ok("delete", "DELETE", ADMIN + "/3") == {"message": "deleted"}
    assert ok("repeat-delete", "DELETE", ADMIN + "/3") == {"message": "deleted"}
    for label, payload in [
        ("missing-prefix", {"upstream_model": "Example"}),
        ("missing-target", {"downstream_model_prefix": PREFIX + "invalid"}),
    ]:
        assert request(label, "POST", ADMIN, payload=payload)["status"] == 400
    assert (
        request("missing-edit", "PUT", ADMIN + "/3", payload={"enabled": True})[
            "status"
        ]
        == 400
    )
    for role in ("guest", "member", "vendor"):
        for method, route, payload in [
            ("GET", ADMIN, None),
            ("POST", ADMIN, ALPHA),
            ("PUT", ADMIN + "/1", {"enabled": False}),
            ("DELETE", ADMIN + "/2", None),
        ]:
            assert request(role + "-" + method, method, route, role, payload)[
                "status"
            ] in (401, 403)
    for role in ("guest", "member"):
        assert request(role + "-vendor-list", "GET", VENDOR, role)["status"] in (
            401,
            403,
        )
    for role, path in [("admin", ADMIN), ("vendor", VENDOR)]:
        assert ok("final-" + role, "GET", path, role) == [alpha, beta]
    # The read-only browser table displays local time, so fix the two fixture timestamps for rendering.
    guest.sql(
        app,
        "UPDATE claude_openai_model_mappings SET created_at='2024-02-01 00:00Z',updated_at='2024-02-03 03:04Z' WHERE id IN (1,2)",
    )
    return observed


if __name__ == "__main__":
    out = Path(sys.argv[1])
    result = {}
    for app in APPS:
        result[app] = run(app)
        out.write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n")
    assert result["latest"] == result["vreference"]
