"""Compare the recovered admin token refresh and event logging v2 routes.

Deployed original vs candidate: Claude and Gemini refresh-token request
validation, proxy resolution failures and event_logging v2 batch responses.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "payment-return-lab"))
import guest_client as g

CLAUDE = "/api/v1/admin/accounts/refresh-token"
GEMINI = "/api/v1/admin/gemini/oauth/refresh-token"
PROXY_ACTIVE = 999901
PROXY_INACTIVE = 999902


def run(app):
    assert g.sql(app, "SELECT current_database()") == "app_" + app
    g.sql(app, """INSERT INTO settings(key,value) VALUES('admin_compliance_acknowledgement:1','{"version":"v2026.06.10","admin_user_id":1,"user_agent":"synthetic-local-fixture"}') ON CONFLICT(key) DO NOTHING""")
    admin = g.login(app)
    g.sql(app, f"""INSERT INTO proxies(id,name,protocol,host,port,status) VALUES
        ({PROXY_ACTIVE},'r6 active fixture','http','127.0.0.1',1,'active'),
        ({PROXY_INACTIVE},'r6 inactive fixture','http','127.0.0.1',1,'inactive')
        ON CONFLICT (id) DO NOTHING""")
    rows = {}

    def step(label, path, body, token="admin", method="POST"):
        reply = list(g.request(app, path, body, admin if token == "admin" else "", method))
        rows[label] = {"status": reply[0], "body": reply[1], "error": reply[2]}

    for label, path in (("v1", "/api/event_logging/batch"), ("v2", "/api/event_logging/v2/batch")):
        step(f"logging-{label}-empty", path, None, "anonymous")
        step(f"logging-{label}-object", path, {}, "anonymous")
        step(f"logging-{label}-events", path, {"events": [{"name": "x"}]}, "anonymous")
        step(f"logging-{label}-admin", path, {"events": []})

    step("claude-anonymous", CLAUDE, {"refresh_token": "x"}, "anonymous")
    step("claude-empty", CLAUDE, {})
    step("claude-blank", CLAUDE, {"refresh_token": ""})
    step("claude-rt-only", CLAUDE, {"rt": "x"})
    step("claude-token", CLAUDE, {"refresh_token": "inert-token-abc"})
    step("claude-token-extra", CLAUDE, {"refresh_token": "inert-token-abc", "unexpected": 1})
    step("claude-proxy-missing", CLAUDE, {"refresh_token": "inert-token-abc", "proxy_id": 999999})
    step("claude-proxy-active", CLAUDE, {"refresh_token": "inert-token-abc", "proxy_id": PROXY_ACTIVE})
    step("claude-proxy-inactive", CLAUDE, {"refresh_token": "inert-token-abc", "proxy_id": PROXY_INACTIVE})
    step("claude-string-body", CLAUDE, "not-json")

    step("gemini-anonymous", GEMINI, {"refresh_token": "x"}, "anonymous")
    step("gemini-empty", GEMINI, {})
    step("gemini-blank", GEMINI, {"refresh_token": ""})
    step("gemini-rt-only", GEMINI, {"rt": "x"})
    step("gemini-token", GEMINI, {"refresh_token": "inert-token-abc"})
    step("gemini-code-assist", GEMINI, {"refresh_token": "inert-token-abc", "oauth_type": "code_assist"})
    step("gemini-google-one", GEMINI, {"refresh_token": "inert-token-abc", "oauth_type": "google_one"})
    step("gemini-ai-studio", GEMINI, {"refresh_token": "inert-token-abc", "oauth_type": "ai_studio", "tier_id": "t1"})
    step("gemini-bad-type", GEMINI, {"refresh_token": "inert-token-abc", "oauth_type": "bogus"})
    step("gemini-bad-type-proxy", GEMINI, {"refresh_token": "inert-token-abc", "oauth_type": "bogus", "proxy_id": 999999})
    step("gemini-proxy-missing", GEMINI, {"refresh_token": "inert-token-abc", "proxy_id": 999999})
    step("gemini-proxy-active", GEMINI, {"refresh_token": "inert-token-abc", "proxy_id": PROXY_ACTIVE})
    step("gemini-proxy-inactive", GEMINI, {"refresh_token": "inert-token-abc", "proxy_id": PROXY_INACTIVE})
    step("gemini-string-body", GEMINI, "not-json")
    return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("--baseline", action="store_true")
    args = parser.parse_args()
    results = {app: run(app) for app in ("vreference", "latest")}
    args.output.write_text(json.dumps(results, sort_keys=True, indent=2) + "\n")
    reference = results["vreference"]
    for label, row in reference.items():
        if label.startswith("logging-"):
            assert row["status"] == 200 and row["body"] is None, (label, row)
        elif label.endswith("-anonymous"):
            assert row["status"] == 401, (label, row)
        elif label in ("claude-empty", "claude-blank", "claude-rt-only",
                       "gemini-empty", "gemini-blank", "gemini-rt-only"):
            assert row["status"] == 400 and "RefreshToken" in row["body"]["message"], (label, row)
        elif "bad-type" in label and "proxy" not in label:
            assert row["status"] == 400 and row["body"]["message"].startswith("Invalid oauth_type"), (label, row)
        elif "proxy-missing" in label:
            assert row["status"] == 404 and row["body"]["reason"] == "PROXY_NOT_FOUND", (label, row)
        elif "string-body" in label:
            assert row["status"] == 400 and "cannot unmarshal" in row["body"]["message"], (label, row)
    if not args.baseline:
        assert results["latest"] == reference, args.output
