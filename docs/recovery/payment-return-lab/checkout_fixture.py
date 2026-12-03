"""Compare order pages against their own ELF services in a no-NIC test guest."""

import hashlib
import json
import subprocess
import time
from pathlib import Path

import guest_client as g


def acknowledge_local_fixture(a):
    assert g.sql(a, "select current_database()") == "app_" + a
    g.sql(
        a,
        """INSERT INTO settings(key,value) VALUES('admin_compliance_acknowledgement:1','{"version":"v2026.06.10","admin_user_id":1,"user_agent":"synthetic-local-fixture"}') ON CONFLICT(key) DO NOTHING""",
    )


vm = g.call("status")
assert vm["ready"]
cmd = subprocess.check_output(["ps", "-p", str(vm["pid"]), "-o", "command="], text=True)
assert "-nic none" in cmd and str(g.GUEST / "guest.cpio.gz") in cmd


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def api(app, method, path, token="", data=None):
    status, body, err = g.request(app, path, data, token, method)
    assert not err and status, (method, path, err)
    return status, body


def success(app, method, path, token="", data=None):
    status, body = api(app, method, path, token, data)
    assert status in (200, 201), (method, path, status, body.get("message"))
    return body["data"]


def setup(app):
    assert g.sql(app, "select current_database()") == "app_" + app
    acknowledge_local_fixture(app)
    admin = success(
        app,
        "POST",
        "/api/v1/auth/login",
        data={
            "email": "operator@example.test",
            "password": (g.GUEST / "synthetic-pass").read_text(),
        },
    )
    login = {
        "email": "orders-reader@example.test",
        "password": "isolated-order-fixture-2026",
    }
    if (
        g.sql(
            app, "select count(*) from users where email='orders-reader@example.test'"
        )
        == "0"
    ):
        success(
            app,
            "POST",
            "/api/v1/admin/users",
            admin["access_token"],
            {**login, "role": "user", "balance": 100},
        )
    user = success(app, "POST", "/api/v1/auth/login", data=login)
    success(
        app,
        "PUT",
        "/api/v1/admin/payment/config",
        admin["access_token"],
        {"enabled": True},
    )
    # The page shell can retain pre-configuration public settings. Restart the test
    # service with its persisted configuration when this guest was already visited.
    html = g.call("http", app, Method="GET", Path="/admin/orders", Accept="text/html")[
        "Text"
    ]
    if '"payment_enabled":false' in html:
        assert not g.call("stop", app).get("Error") and not g.call("spawn", app).get(
            "Error"
        )
        for _ in range(140):
            if g.call("http", app, Method="GET", Path="/health").get("Status") == 200:
                break
            time.sleep(0.2)
        admin = success(
            app,
            "POST",
            "/api/v1/auth/login",
            data={
                "email": "operator@example.test",
                "password": (g.GUEST / "synthetic-pass").read_text(),
            },
        )
        user = success(app, "POST", "/api/v1/auth/login", data=login)
        assert (
            '"payment_enabled":true'
            in g.call(
                "http", app, Method="GET", Path="/admin/orders", Accept="text/html"
            )["Text"]
        )
    seed = (
        Path(__file__)
        .with_name("orders-fixture.sql")
        .read_text()
        .replace("UI_USER", str(int(user["user"]["id"])))
        .replace("UI_ADMIN", str(int(admin["user"]["id"])))
    )
    g.sql(app, seed)
    return admin, user
