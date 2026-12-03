"""Create disposable local users and redeem codes through ordinary application endpoints."""

from datetime import datetime
from decimal import Decimal

import guest_client as g
from checkout_fixture import api, setup, success


def prepare(app, label):
    admin, other = setup(app)
    admin_token = admin["access_token"]
    manage = "/api/v1/admin/redeem-codes"
    creds = {
        "email": "redeem-" + label + "@example.test",
        "password": (g.GUEST / "synthetic-pass").read_text(),
    }
    success(
        app,
        "POST",
        "/api/v1/admin/users",
        admin_token,
        {**creds, "role": "user", "balance": 4.75, "concurrency": 3},
    )
    member = success(app, "POST", "/api/v1/auth/login", data=creds)
    uid = int(member["user"]["id"])
    token = member["access_token"]
    group = success(
        app,
        "POST",
        "/api/v1/admin/groups",
        admin_token,
        {
            "platform": "openai",
            "name": "Weekly vouchers " + label,
            "rate_multiplier": 1,
            "subscription_type": "subscription",
        },
    )
    gid = int(group["id"])

    def generate(type_, value, count=1, **extra):
        return success(
            app,
            "POST",
            manage + "/generate",
            admin_token,
            {"type": type_, "value": value, "count": count, **extra},
        )

    def profile():
        user = success(app, "GET", "/api/v1/auth/me", token)
        return {"balance": float(user["balance"]), "concurrency": user["concurrency"]}

    def history(who=token, query="?page=1&page_size=20"):
        return success(app, "GET", "/api/v1/redeem/history" + query, who)

    def ledger():
        raw = g.sql(app, f"select balance,concurrency from users where id={uid}")
        balance, concurrency = raw.split("|")
        return {"balance": float(Decimal(balance)), "concurrency": int(concurrency)}

    def seed_history():
        for i in range(23):
            payload = {
                "code": f"local-{label}-history-{i:02}",
                "value": 0.25,
                "user_id": uid,
            }
            row = success(
                app, "POST", manage + "/create-and-redeem", admin_token, payload
            )
            assert (
                row["redeem_code"]["type"] == "balance"
                and row["redeem_code"]["status"] == "used"
            )
        success(
            app,
            "POST",
            f"/api/v1/admin/users/{uid}/balance",
            admin_token,
            {
                "operation": "subtract",
                "balance": 1.25,
                "notes": "Fixture service credit adjustment",
            },
        )

    def assert_history(minted):
        own = history(query="?page_size=100")
        ids = {v["id"] for v in own["items"]}
        assert ids.issuperset(minted) and all(v["used_by"] == uid for v in own["items"])
        peer = history(other["access_token"], "?page_size=100")
        assert not ids.intersection(v["id"] for v in peer["items"])
        result = {}
        for name, query in [
            ("legacy", ""),
            ("page_1", "?page=1"),
            ("page_2", "?page=2"),
            ("size_50", "?page_size=50"),
            ("capped", "?page_size=120"),
            ("beyond", "?page=6&page_size=20"),
        ]:
            value = history(query=query)
            if name == "legacy":
                assert [v["id"] for v in value] == [v["id"] for v in own["items"]][:25]
                result[name] = {"list_rows": len(value)}
            else:
                rows = value["items"]
                offset = (value["page"] - 1) * value["page_size"]
                assert [v["id"] for v in rows] == [v["id"] for v in own["items"]][
                    offset : offset + value["page_size"]
                ]
                result[name] = {
                    **{k: value[k] for k in ("total", "page", "page_size", "pages")},
                    "rows": len(rows),
                }
        result["peer_history_disjoint"] = True
        for key, query in [
            ("invalid_page", "?page=0"),
            ("invalid_size", "?page_size="),
        ]:
            code, body = api(app, "GET", "/api/v1/redeem/history" + query, token)
            assert code == 400
            result[key] = {"http": code, "message": body["message"]}
        return result

    def entitlement():
        row = g.sql(
            app,
            f"select extract(epoch from starts_at),extract(epoch from expires_at),status from user_subscriptions where user_id={uid} and group_id={gid} and deleted_at is null",
        )
        start, end, status = row.split("|")
        assert status == "active"
        return Decimal(start), Decimal(end)

    def permission():
        out = {}
        for name, method, path, who, payload in [
            ("guest_history", "GET", "/api/v1/redeem/history", "", None),
            ("member_admin_list", "GET", manage, token, None),
            (
                "member_admin_generate",
                "POST",
                manage + "/generate",
                token,
                {"type": "balance", "count": 1, "value": 1},
            ),
        ]:
            code, _ = api(app, method, path, who, payload)
            assert code in (401, 403)
            out[name] = code
        return out

    def reduce_subscription():
        start, before = entitlement()
        wallet = ledger()
        payload = {
            "code": "local-" + label + "-unused-days",
            "user_id": uid,
            "type": "subscription",
            "group_id": gid,
            "validity_days": -3,
            "value": 1,
            "notes": "Return three unused subscription days",
        }
        reply = success(
            app, "POST", manage + "/create-and-redeem", admin_token, payload
        )
        after_start, after = entitlement()
        # Repeating the same fulfillment must keep the first expiration.
        again = success(
            app, "POST", manage + "/create-and-redeem", admin_token, payload
        )
        assert reply["redeem_code"]["id"] == again["redeem_code"]["id"]
        assert after_start == start and entitlement()[1] == after and ledger() == wallet
        days = (before - after) / Decimal(86400)
        assert abs(days - 3) < Decimal(".0001"), days
        return {
            "days_removed": round(days),
            "same_issuance_on_repeat": True,
            "wallet_unchanged": True,
        }

    def audit_codes():
        records = generate("balance", 2, 2, expires_in_days=3)
        ids = [r["id"] for r in records]

        def parse(value):
            return datetime.fromisoformat(value)

        for record in records:
            assert (
                abs(
                    (
                        parse(record["expires_at"]) - parse(record["created_at"])
                    ).total_seconds()
                    - 3 * 86400
                )
                < 5
            )
        res = success(
            app,
            "POST",
            manage + "/batch-update",
            admin_token,
            {
                "ids": ids,
                "fields": {"notes": "Fixture batch note", "status": "disabled"},
            },
        )
        assert res["updated"] == 2, res
        for id_ in ids:
            code = success(app, "GET", manage + "/" + str(id_), admin_token)
            assert (
                code["status"] == "disabled" and code["notes"] == "Fixture batch note"
            )
        before = ledger()
        reject, detail = api(
            app, "POST", "/api/v1/redeem", token, {"code": records[0]["code"]}
        )
        assert before == ledger()
        res = success(
            app,
            "POST",
            manage + "/batch-update",
            admin_token,
            {"ids": ids, "fields": {"status": "unused", "expires_at": None}},
        )
        assert res["updated"] == 2
        expired = success(
            app, "POST", manage + "/" + str(ids[0]) + "/expire", admin_token
        )
        assert expired["status"] == "expired"
        reject2, detail2 = api(
            app, "POST", "/api/v1/redeem", token, {"code": records[0]["code"]}
        )
        assert reject >= 400 and reject2 >= 400 and before == ledger()
        return {
            "disabled": {"http": reject, "message": detail.get("message")},
            "expired": {"http": reject2, "message": detail2.get("message")},
            "updated_each": 2,
            "wallet_unchanged": True,
            "expiry_days": 3,
        }

    return {
        "admin": admin,
        "member": member,
        "group": group,
        "generate": generate,
        "profile": profile,
        "ledger": ledger,
        "history": history,
        "seed_history": seed_history,
        "assert_history": assert_history,
        "entitlement": entitlement,
        "permission": permission,
        "audit_codes": audit_codes,
        "reduce_subscription": reduce_subscription,
    }
