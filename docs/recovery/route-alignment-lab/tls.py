"""Compare the recovered TLS fingerprint profile routes (admin + vendor).

Deployed original vs candidate: list/get/create/update/clone/set-default/delete
semantics, builtin protection, reference counting, JA3 metadata and the vendor
read-only listing.
"""
import argparse
import json
import sys
from datetime import datetime, timedelta
from pathlib import Path

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB / "payment-return-lab"))
sys.path.insert(0, str(LAB / "vendor-health-lab"))
from compare import setup
import guest_client as g

ACCOUNT = 887200
ADMIN_ALIAS = "/api/v1/admin/tls-profiles"
ADMIN_MAIN = "/api/v1/admin/tls-fingerprint-profiles"
VENDOR = "/api/v1/vendor/tls-profiles"
FIELDS = ("id", "name", "description", "enable_grease", "cipher_suites", "curves",
          "point_formats", "signature_algorithms", "alpn_protocols", "supported_versions",
          "key_share_groups", "psk_modes", "extensions", "is_builtin", "is_default", "ja3",
          "ref_count", "created_at", "updated_at")


def call(app, method, path, token, data=None):
    status, body, err = g.request(app, path, data, token, method)
    return {"status": status, "body": body, "error": err}


def run(app):
    start = datetime.fromisoformat(g.sql(app, "SELECT clock_timestamp()"))
    owner, tokens = setup(app)
    rows = {}

    def record(label, reply, pick=None):
        if pick is not None:
            reply = dict(reply)
            body = reply.get("body")
            if isinstance(body, dict):
                data = body.get("data")
                if isinstance(data, dict) and pick in data:
                    reply["body"] = dict(body)
                    reply["body"]["data"] = data[pick]
                elif isinstance(data, list):
                    reply["body"] = dict(body)
                    reply["body"]["data"] = {"profiles": [
                        {k: item.get(k) for k in FIELDS if k in item} for item in data]}
        rows[label] = reply

    admin = tokens["admin"]
    for label, base in (("alias", ADMIN_ALIAS), ("main", ADMIN_MAIN)):
        record(f"{label}-list", call(app, "GET", base, admin))
        record(f"{label}-get-builtin", call(app, "GET", base + "/1", admin))
        record(f"{label}-get-missing", call(app, "GET", base + "/999999", admin))
        record(f"{label}-get-invalid", call(app, "GET", base + "/abc", admin))
        record(f"{label}-anonymous", call(app, "GET", base, ""))

    # create validation
    record("create-empty", call(app, "POST", ADMIN_MAIN, admin, {}))
    record("create-blank-name", call(app, "POST", ADMIN_MAIN, admin, {"name": ""}))
    record("create-name-number", call(app, "POST", ADMIN_MAIN, admin, {"name": 5}))
    record("create-bad-cipher", call(app, "POST", ADMIN_MAIN, admin, {"name": "tls-lab bad cipher", "cipher_suites": "abc"}))
    record("create-cipher-overflow", call(app, "POST", ADMIN_MAIN, admin, {"name": "tls-lab overflow", "cipher_suites": [70000]}))
    record("create-string-body", call(app, "POST", ADMIN_MAIN, admin, "not-json"))
    record("create-first", call(app, "POST", ADMIN_MAIN, admin, {
        "name": "tls-lab primary", "description": "first", "enable_grease": False,
        "cipher_suites": [10], "curves": [29], "point_formats": [0], "key_share_groups": [29],
    }), pick="data")
    first = (rows["create-first"]["body"] or {}).get("data", {})
    pid = first.get("id")
    record("create-second", call(app, "POST", ADMIN_MAIN, admin, {
        "name": "tls-lab secondary", "description": "second", "enable_grease": True,
        "cipher_suites": [1, 2], "extensions": [2570, 10], "point_formats": [4],
    }), pick="data")
    second_id = ((rows["create-second"]["body"] or {}).get("data") or {}).get("id")
    record("create-duplicate", call(app, "POST", ADMIN_MAIN, admin, {"name": "tls-lab primary"}))

    # update semantics
    record("update-alias-put", call(app, "PUT", ADMIN_ALIAS + "/" + str(pid), admin, {
        "name": "tls-lab primary v2", "description": None, "enable_grease": True,
        "cipher_suites": [4865, 4866], "point_formats": [0, 1], "key_share_groups": [29],
        "extensions": [0, 10],
    }), pick="data")
    record("update-main-patch-desc", call(app, "PATCH", ADMIN_MAIN + "/" + str(pid), admin,
                                          {"description": "patched desc"}), pick="data")
    record("update-main-patch-empty", call(app, "PATCH", ADMIN_MAIN + "/" + str(pid), admin, {}), pick="data")
    record("update-main-patch-builtin", call(app, "PATCH", ADMIN_MAIN + "/1", admin,
                                             {"description": "tls-lab builtin desc"}), pick="data")
    record("update-main-patch-builtin-cipher", call(app, "PATCH", ADMIN_MAIN + "/1", admin,
                                                    {"cipher_suites": [4865]}), pick="data")
    record("update-patch-missing", call(app, "PATCH", ADMIN_MAIN + "/999999", admin, {"description": "x"}))
    record("update-put-missing", call(app, "PUT", ADMIN_MAIN + "/999999", admin, {"description": "x"}))
    record("update-patch-invalid-json", call(app, "PATCH", ADMIN_MAIN + "/" + str(pid), admin, "nope"))
    record("update-put-empty-body", call(app, "PUT", ADMIN_MAIN + "/" + str(second_id), admin, {}), pick="data")

    # clone
    record("clone-primary", call(app, "POST", ADMIN_MAIN + "/" + str(pid) + "/clone", admin, {}), pick="data")
    record("clone-alias-builtin", call(app, "POST", ADMIN_ALIAS + "/1/clone", admin, {}), pick="data")
    record("clone-missing", call(app, "POST", ADMIN_MAIN + "/999999/clone", admin, {}))
    record("clone-invalid", call(app, "POST", ADMIN_MAIN + "/abc/clone", admin, {}))

    # set default
    record("default-builtin", call(app, "POST", ADMIN_MAIN + "/1/set-default", admin, {}))
    record("default-primary", call(app, "POST", ADMIN_ALIAS + "/" + str(pid) + "/set-default", admin, {}), pick="data")
    record("default-missing", call(app, "POST", ADMIN_MAIN + "/999999/set-default", admin, {}))
    record("default-invalid", call(app, "POST", ADMIN_MAIN + "/abc/set-default", admin, {}))

    # delete semantics
    record("delete-builtin", call(app, "DELETE", ADMIN_MAIN + "/1", admin))
    g.sql(app, f"""INSERT INTO accounts(id,name,platform,type,credentials,extra,status,schedulable)
        VALUES({ACCOUNT},'tls-lab holder','openai','apikey','{{}}',
        jsonb_build_object('tls_fingerprint_profile_id',{second_id}),'active',true) ON CONFLICT DO NOTHING""")
    record("delete-in-use", call(app, "DELETE", ADMIN_MAIN + "/" + str(second_id), admin))
    g.sql(app, f"DELETE FROM accounts WHERE id={ACCOUNT}")
    record("delete-secondary", call(app, "DELETE", ADMIN_ALIAS + "/" + str(second_id), admin))
    record("delete-missing", call(app, "DELETE", ADMIN_MAIN + "/999999", admin))
    record("delete-invalid", call(app, "DELETE", ADMIN_MAIN + "/abc", admin))

    # vendor listing
    for role in ("owner", "member", "admin", "anonymous"):
        record(f"vendor-{role}", call(app, "GET", VENDOR, tokens[role]))

    table = g.sql(app, "SELECT jsonb_agg(jsonb_build_object(" +
                  ",".join(f"'{k}',{k}" for k in ("id", "name", "description", "enable_grease", "cipher_suites",
                                                  "curves", "point_formats", "signature_algorithms", "alpn_protocols",
                                                  "supported_versions", "key_share_groups", "psk_modes", "extensions",
                                                  "is_builtin", "is_default", "ja3")) +
                  ") ORDER BY id) FROM tls_fingerprint_profiles")
    rows["_table"] = json.loads(table)
    end = datetime.fromisoformat(g.sql(app, "SELECT clock_timestamp()"))
    return rows, (start - timedelta(seconds=2), end + timedelta(seconds=2))


def normalize(rows, window):
    def walk(value):
        if isinstance(value, list):
            return [walk(v) for v in value]
        if not isinstance(value, dict):
            return value
        out = {}
        for key, v in value.items():
            if key in ("created_at", "updated_at") and isinstance(v, str):
                dt = datetime.fromisoformat(v.replace("Z", "+00:00"))
                assert dt <= window[1], (key, v)
                out[key] = "<fixture time>"
            else:
                out[key] = walk(v)
        return out
    return walk(rows)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("--baseline", action="store_true")
    args = parser.parse_args()
    results = {}
    windows = {}
    for app in ("vreference", "latest"):
        rows, window = run(app)
        windows[app] = window
        results[app] = normalize(rows, window)
    args.output.write_text(json.dumps(results, sort_keys=True, indent=2) + "\n")
    reference = results["vreference"]
    assert results["latest"] == reference, args.output
