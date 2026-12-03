"""Fixed ingress, page and business-read cases for the two no-NIC guest services."""

import hashlib
import json
import re
import sys
import uuid
from pathlib import Path

import guest_client as guest
from checkout_fixture import acknowledge_local_fixture, success

ALLOW = "GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS"


def exercise(app, label):
    # Importing checkout_fixture also verifies the supervisor PID, initramfs and no-NIC mode.
    assert guest.sql(app, "select current_database()") == "app_" + app
    acknowledge_local_fixture(app)
    operator = guest.login(app)
    password = (guest.GUEST / "synthetic-pass").read_text()
    mail = f"ingress-{label}@example.test"
    member_login = dict(email=mail, password=password)
    success(
        app,
        "POST",
        "/api/v1/admin/users",
        operator,
        {**member_login, "role": "user", "balance": 12.50},
    )
    member = success(app, "POST", "/api/v1/auth/login", data=member_login)[
        "access_token"
    ]
    vendor_login = dict(email=f"vendor-{label}@example.test", password=password)
    success(
        app,
        "POST",
        "/api/v1/admin/vendors",
        operator,
        {**vendor_login, "username": "ingress " + label},
    )
    vendor = success(app, "POST", "/api/v1/vendor/auth/login", data=vendor_login)[
        "access_token"
    ]
    request_ids = set()
    cases = {}

    def call(name, action, method, path, status, **kwargs):
        r = guest.call(action, app, Method=method, Path=path, **kwargs)
        assert not r.get("Error") and r.get("Status") == status, (
            name,
            r.get("Status"),
            r.get("Error"),
        )
        rid = uuid.UUID(r["RequestID"])
        assert rid.version == 4 and rid not in request_ids
        request_ids.add(rid)
        policy = re.sub(
            r"'nonce-[^']+'", "'nonce-<per-response>'", r["ContentSecurityPolicy"]
        )
        entry = dict(
            status=status,
            method=method,
            content_type=r["ContentType"],
            allow=r["Allow"],
            csp=policy,
            nosniff=r["NoSniff"],
            cache_control=r["CacheControl"],
        )
        cases[name] = entry
        return r, entry

    for name, method, path, status, kind, accept in [
        ("health", "GET", "/health", 200, "json", "application/json"),
        (
            "public-settings",
            "GET",
            "/api/v1/settings/public",
            200,
            "json",
            "application/json",
        ),
        ("setup-status", "GET", "/setup/status", 200, "json", "application/json"),
        ("home", "GET", "/", 200, "html", "text/html"),
        ("dashboard-shell", "GET", "/dashboard", 200, "html", "text/html"),
        (
            "purchase-shell",
            "GET",
            "/purchase?tab=subscription",
            200,
            "html",
            "text/html",
        ),
        ("spa-fallback", "GET", "/fixture/environment", 200, "html", "text/html"),
        ("spa-head", "HEAD", "/fixture/environment", 200, "empty", "text/html"),
        (
            "spa-query",
            "GET",
            "/fixture/environment?label=.env.example",
            200,
            "html",
            "text/html",
        ),
        (
            "unknown-api",
            "GET",
            "/api/v1/fixture-missing",
            404,
            "missing",
            "application/json",
        ),
        ("models-requires-login", "GET", "/v1/models", 401, "json", "application/json"),
        (
            "ordinary-post",
            "POST",
            "/fixture/environment",
            404,
            "missing",
            "application/json",
        ),
        (
            "ordinary-put",
            "PUT",
            "/fixture/environment",
            404,
            "missing",
            "application/json",
        ),
        (
            "ordinary-patch",
            "PATCH",
            "/fixture/environment",
            404,
            "missing",
            "application/json",
        ),
        (
            "ordinary-delete",
            "DELETE",
            "/fixture/environment",
            404,
            "missing",
            "application/json",
        ),
        (
            "options",
            "OPTIONS",
            "/api/v1/payment/plans",
            403,
            "empty",
            "application/json",
        ),
        (
            "unsupported-method",
            "CONNECT",
            "/fixture/environment",
            405,
            "empty",
            "text/html",
        ),
        (
            "reserved-fixture-get",
            "GET",
            "/fixture/.env.example/sample",
            404,
            "empty",
            "text/html",
        ),
        (
            "reserved-fixture-head",
            "HEAD",
            "/fixture/.env.example/sample",
            404,
            "empty",
            "text/html",
        ),
        (
            "reserved-fixture-post",
            "POST",
            "/fixture/.env.example/sample",
            404,
            "empty",
            "application/json",
        ),
    ]:
        r, entry = call(name, "page-meta", method, path, status, Accept=accept)
        assert r["Text"] == kind, (name, r["Text"], kind)
        entry["body_kind"] = kind
        if status == 405 or name.startswith("reserved-fixture"):
            assert not entry["nosniff"] and not entry["csp"]
            assert entry["allow"] == (ALLOW if status == 405 else "")
        if name in {"home", "spa-fallback", "health"}:
            assert entry["nosniff"] == "nosniff" and entry["csp"]

    assets = Path(__file__).resolve().parents[3] / "backend/internal/web/dist"
    for asset in ["logo.svg", "logo-mark.png", "assets/LoadingSpinner-DT-rtrW_.css"]:
        raw = (assets / asset).read_bytes()
        conditions = [
            ("get", "GET", 200, {}, raw),
            ("head", "HEAD", 200, {}, b""),
            ("range", "GET", 206, {"ByteRange": "bytes=0-15"}, raw[:16]),
        ]
        for case, method, code, extras, expected in conditions:
            r, entry = call(
                f"{asset}/{case}",
                "asset-meta",
                method,
                "/" + asset,
                code,
                Encoding="identity",
                **extras,
            )
            assert r["DecodedDigest"] == hashlib.sha256(expected).hexdigest()
            entry.update(
                length=r["Length"],
                accept_ranges=r["AcceptRanges"],
                body_sha256=r["DecodedDigest"],
            )
    # These calls follow the normal API authentication and business handlers.
    for name, path, token, status in [
        ("member-profile", "/api/v1/user/profile", member, 200),
        ("member-orders", "/api/v1/payment/orders/my", member, 200),
        ("operator-revenue", "/api/v1/admin/payment/dashboard?days=1", operator, 200),
        ("member-admin-revenue", "/api/v1/admin/payment/dashboard?days=1", member, 403),
        ("vendor-profile", "/api/v1/vendor/me", vendor, 200),
        (
            "vendor-gemini",
            "/api/v1/vendor/accounts/gemini/oauth/capabilities",
            vendor,
            200,
        ),
        ("vendor-grok", "/api/v1/vendor/accounts/grok/oauth/capabilities", vendor, 200),
        ("anonymous-vendor", "/api/v1/vendor/me", "", 401),
    ]:
        r, entry = call(name, "http", "GET", path, status, Token=token)
        b = r["Body"]
        if status != 200:
            entry["error"] = b
        else:
            assert b["code"] == 0
            data = b["data"]
            if name == "member-profile":
                assert (data["email"], data["role"], data["balance"]) == (
                    mail,
                    "user",
                    12.5,
                )
                entry["projection"] = {
                    k: data[k] for k in ("role", "balance", "status")
                }
            elif name == "vendor-profile":
                assert (
                    data["email"] == vendor_login["email"]
                    and data["status"] == "active"
                )
                entry["projection"] = {"status": data["status"]}
            else:
                entry["data"] = data
                if name == "member-orders":
                    assert data["total"] == 0 and data["items"] == []
                if name == "operator-revenue":
                    assert data["total_count"] == 0 and len(data["daily_series"]) == 1
    # Use the ordinary test member and one bounded JSON body for each boundary.
    # Keep the request and all issued login values out of the recorded evidence.
    for byte_count, expected in [(65535, 200), (65536, 200), (65537, 400)]:
        fields = {**member_login, "client_note": ""}
        size = len(json.dumps(fields, separators=(",", ":")).encode())
        fields["client_note"] = "a" * (byte_count - size)
        payload = json.dumps(fields, separators=(",", ":"))
        assert len(payload.encode()) == byte_count
        response, entry = call(
            f"login-body-{byte_count}",
            "http",
            "POST",
            "/api/v1/auth/login",
            expected,
            Payload=payload,
        )
        body = response["Body"]
        entry["request_bytes"] = byte_count
        if expected == 200:
            assert (
                body["data"]["access_token"] and body["data"]["user"]["email"] == mail
            )
            entry["user_role"] = body["data"]["user"]["role"]
        else:
            assert body["code"] == 400 and "request body too large" in body["message"]
            entry["error"] = body
    return dict(cases=cases, distinct_request_ids=len(request_ids))


if __name__ == "__main__":
    output, label = Path(sys.argv[1]), sys.argv[2]
    assert label.isascii() and label.isalnum() and len(label) <= 18
    results = {}
    for app in ["vreference", "latest"]:
        results[app] = exercise(app, label)
        output.write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n")
    assert results["vreference"] == results["latest"], [
        k
        for k, v in results["vreference"]["cases"].items()
        if results["latest"]["cases"].get(k) != v
    ]
