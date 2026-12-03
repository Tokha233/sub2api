"""Compare public configuration reads on two ELF services in the private recovery guest."""

import json
import sys
import time
from pathlib import Path

import guest_client as guest
from checkout_fixture import acknowledge_local_fixture, api, success

VENDORS = "/api/v1/admin/vendors"
VENDOR_LOGIN = "/api/v1/vendor/auth/login"
PROVIDERS = ("gemini", "grok")


def restart(app, mode):
    assert not guest.call("stop", app).get("Error")
    result = guest.call("spawn", app, Payload="caps-" + mode)
    assert not result.get("Error"), result.get("Error")
    for _ in range(200):
        if guest.call("http", app, Method="GET", Path="/health").get("Status") == 200:
            return
        time.sleep(0.15)
    raise RuntimeError(f"{app} did not return to health in mode {mode}")


def exercise(app, label):
    assert guest.sql(app, "select current_database()") == "app_" + app
    accounts_before = int(guest.sql(app, "select count(*) from accounts"))
    acknowledge_local_fixture(app)
    admin = guest.login(app)
    pwd = (guest.GUEST / "synthetic-pass").read_text()
    vendor_ids, identities = {}, {}
    for role in ["standard", "restricted"]:
        email = f"caps-{role}-{label}@example.test"
        vendor = success(
            app,
            "POST",
            VENDORS,
            admin,
            dict(email=email, username=f"{role} {label}", password=pwd),
        )
        vendor_ids[role] = int(vendor["id"])
        login = success(app, "POST", VENDOR_LOGIN, data=dict(email=email, password=pwd))
        identities[role] = login["access_token"]
    subject = "/api/v1/admin/users"
    customer = dict(email=f"caps-member-{label}@example.test", password=pwd)
    success(app, "POST", subject, admin, {**customer, "role": "user"})
    member = success(app, "POST", "/api/v1/auth/login", data=customer)["access_token"]
    policy_path = VENDORS + "/" + str(vendor_ids["restricted"]) + "/self-service-policy"
    policy = success(app, "GET", policy_path, admin)
    read_only = {
        **policy,
        **{k: False for k in policy if k.startswith("can_")},
        "allowed_platforms": ["openai"],
        "allowed_account_types": ["apikey"],
    }
    saved = success(app, "PUT", policy_path, admin, read_only)
    assert not any(saved[k] for k in saved if k.startswith("can_"))
    assert saved["allowed_platforms"] == ["openai"] and saved[
        "allowed_account_types"
    ] == ["apikey"]
    observations = {}

    def record(case, token, path, expected_status, expected=None):
        status, body = api(app, "GET", path, token)
        assert status == expected_status, (case, status, body)
        if expected is not None:
            assert body == {"code": 0, "message": "success", "data": expected}, (
                case,
                body,
            )
        assert "access_token" not in json.dumps(
            body
        ) and "local-test-value" not in json.dumps(body)
        observations[case] = {"status": status, "body": body}

    for mode in ["default", "gemini", "grok", "both", "default-again"]:
        restart(app, "default" if mode == "default-again" else mode)
        values = {
            "gemini": {
                "ai_studio_oauth_enabled": mode in ["gemini", "both"],
                "required_redirect_uris": ["http://localhost:1455/auth/callback"],
            },
            "grok": {"password_auth_enabled": mode in ["grok", "both"]},
        }
        for provider in PROVIDERS:
            path = f"/api/v1/vendor/accounts/{provider}/oauth/capabilities"
            for role, token in identities.items():
                record(f"{mode}/{provider}/{role}", token, path, 200, values[provider])
            record(
                f"{mode}/{provider}/admin-view",
                admin,
                f"/api/v1/admin/{provider}/oauth/capabilities",
                200,
                values[provider],
            )
            if mode == "default":
                for role, token in [
                    ("anonymous", ""),
                    ("member", member),
                    ("admin-on-vendor-route", admin),
                ]:
                    record(
                        f"{mode}/{provider}/{role}",
                        token,
                        path,
                        401 if role == "anonymous" else 403,
                    )
    admin = guest.login(app)
    url = VENDORS + "/" + str(vendor_ids["standard"])
    for state, expected in [("suspended", 403), ("active", 200), ("deleted", 401)]:
        if state == "deleted":
            success(app, "DELETE", url, admin)
        else:
            success(app, "PATCH", url, admin, dict(status=state))
        for provider in PROVIDERS:
            path = f"/api/v1/vendor/accounts/{provider}/oauth/capabilities"
            record(
                f"lifecycle/{state}/{provider}", identities["standard"], path, expected
            )
            record(
                f"peer/{state}/{provider}",
                identities["restricted"],
                path,
                200,
                values[provider],
            )
    accounts_after = int(guest.sql(app, "select count(*) from accounts"))
    assert accounts_before == accounts_after == 0
    return {
        "reads": observations,
        "provider_accounts_before": accounts_before,
        "provider_accounts_after": accounts_after,
    }


if __name__ == "__main__":
    output, label = Path(sys.argv[1]), sys.argv[2]
    assert label.isascii() and label.isalnum() and len(label) <= 18
    results = {}
    for app in ["vreference", "latest"]:
        results[app] = exercise(app, label)
        output.write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n")
    assert results["vreference"] == results["latest"]
