"""Compare a single synthetic member's login, Redis window and session on each service."""

import json
import sys
import time
from pathlib import Path

import guest_client as guest
from checkout_fixture import acknowledge_local_fixture, success

EMAIL = "login-limit-member@example.test"
SECOND = "login-limit-second@example.test"


def exercise(app):
    acknowledge_local_fixture(app)
    operator = guest.login(app)
    password = (guest.GUEST / "synthetic-pass").read_text()
    for address in (EMAIL, SECOND):
        success(
            app,
            "POST",
            "/api/v1/admin/users",
            operator,
            {"email": address, "password": password, "role": "user", "balance": 12.5},
        )

    events = {}
    timing = {}
    counts = []

    def fixture(action):
        response = guest.call("login-subject-" + action, app)
        assert not response.get("Error"), (action, response["Error"])
        return response["Text"]

    def check_count(expected):
        observed = int(fixture("read"))
        assert observed == expected
        counts.append(observed)

    def login(case, address, expected):
        r = guest.call(
            "http",
            app,
            Method="POST",
            Path="/api/v1/auth/login",
            Payload=json.dumps({"email": address, "password": password}),
        )
        assert not r.get("Error") and r["Status"] == expected, (case, r["Status"])
        body = r["Body"]
        if expected == 429:
            assert body == {
                "error": "rate limit exceeded",
                "message": "Too many requests, please try again later",
            }
            timing["retry_after_seconds"] = int(r["RetryAfter"])
            ttl = int(fixture("ttl"))
            assert 0 < ttl <= 8000
            remaining_seconds = (ttl + 999) // 1000
            assert (
                remaining_seconds
                <= timing["retry_after_seconds"]
                <= min(8, remaining_seconds + 1)
            )
            timing["rejected_ttl_ms"] = ttl
            events[case] = {"status": expected, "body": body}
            return
        assert body["code"] == 0 and body["data"]["user"]["email"] == address
        assert body["data"]["user"]["role"] == "user" and not r["RetryAfter"]
        assert body["data"]["access_token"] and body["data"]["refresh_token"]
        events[case] = {
            "status": expected,
            "access_and_refresh_issued": True,
            "role": "user",
        }
        return body["data"]["access_token"]

    assert fixture("read") == "" and fixture("ttl") == "-2"
    first_token = login("new-window", EMAIL, 200)
    check_count(1)
    timing["initial_ttl_ms"] = int(fixture("ttl"))
    assert 890_000 <= timing["initial_ttl_ms"] <= 900_000
    # The fixture moves this member to a near-full short window. All HTTP requests use valid credentials.
    assert fixture("near-limit") == "OK"
    login("last-slot", EMAIL, 200)
    check_count(10)
    login("full-window", EMAIL, 429)
    check_count(11)
    login("second-member", SECOND, 200)
    check_count(11)
    status, body, error = guest.request(app, "/api/v1/user/profile", token=first_token)
    assert not error and status == 200 and body["code"] == 0
    profile = body["data"]
    assert profile["email"] == EMAIL and profile["balance"] == 12.5
    events["existing-session"] = {
        "status": status,
        "balance": profile["balance"],
        "role": profile["role"],
    }
    deadline = time.monotonic() + 12
    while int(fixture("ttl")) != -2:
        assert time.monotonic() < deadline
        time.sleep(0.25)
    login("expired-window", EMAIL, 200)
    check_count(1)
    timing["renewed_ttl_ms"] = int(fixture("ttl"))
    assert 890_000 <= timing["renewed_ttl_ms"] <= 900_000
    return {"events": events, "observed_counts": counts, "timing": timing}


if __name__ == "__main__":
    results = {}
    for app in ("vreference", "latest"):
        results[app] = exercise(app)
        Path(sys.argv[1]).write_text(json.dumps(results, indent=2) + "\n")
    for name in ("events", "observed_counts"):
        assert results["vreference"][name] == results["latest"][name]
