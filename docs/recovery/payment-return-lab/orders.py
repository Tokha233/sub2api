"""Exercise owner and public order state with a synthetic wallet in each service."""

import json
import sys
from pathlib import Path

import guest_client as g
from checkout_fixture import api, setup


def run(app):
    admin, user = setup(app)
    token = user["access_token"]
    prefix = "/api/v1/payment/"
    states = {}

    def req(label, method, path, who="", data=None):
        code, body = api(app, method, prefix + path, who, data)
        # Only retain whitelisted business fields in evidence.
        value = body.get("data")
        states[label] = {
            "http": code,
            "error": body.get("reason", ""),
            "fields": sorted(value) if isinstance(value, dict) else [],
            "value": {
                k: v
                for k, v in (value or {}).items()
                if k
                in (
                    "id",
                    "out_trade_no",
                    "order_type",
                    "status",
                    "paid",
                    "amount",
                    "pay_amount",
                    "bonus_amount",
                    "fee_rate",
                    "currency",
                    "refund_amount",
                )
            }
            if isinstance(value, dict)
            else None,
        }
        return states[label]

    for n in range(1, 16):
        owner = req("own-" + str(n), "GET", "orders/" + str(788000 + n), token)
        public = req(
            "public-" + str(n),
            "POST",
            "public/orders/verify",
            data={"out_trade_no": "UI-ORDER-" + str(n)},
        )
        assert owner["http"] == (403 if n == 15 else 200), (n, owner)
        assert (
            public["http"] == 200
            and "user_email" not in public["fields"]
            and "user_id" not in public["fields"]
        )
    assert req("guest", "GET", "orders/788001")["http"] == 401
    for label, path, data in [
        ("missing", "public/orders/verify", {"out_trade_no": "UI-ABSENT"}),
        ("blank", "public/orders/verify", {"out_trade_no": "  "}),
        ("empty-resume", "public/orders/resolve", {"resume_token": ""}),
        (
            "invalid-resume",
            "public/orders/resolve",
            {"resume_token": "invalid-fixture"},
        ),
    ]:
        assert req(label, "POST", path, data=data)["http"] in (400, 404)
    req("foreign-cancel", "POST", "orders/788015/cancel", token)

    def wallet():
        return g.sql(
            app, "select balance from users where email='orders-reader@example.test'"
        )

    before = wallet()
    for label in ("cancel", "repeat-cancel"):
        req(label, "POST", "orders/788018/cancel", token)
    req("after-cancel", "GET", "orders/788018", token)
    assert (
        states["cancel"]["http"] == 200
        and states["repeat-cancel"]["http"] != 200
        and states["after-cancel"]["value"]["status"] == "CANCELLED"
        and before == wallet()
    )
    states["wallet"] = {"before": before, "after": wallet()}
    return states


if __name__ == "__main__":
    out = Path(sys.argv[1])
    result = {}
    for app in ["vreference", "latest"]:
        result[app] = run(app)
        out.write_text(json.dumps(result, indent=2) + "\n")
    assert result["latest"] == result["vreference"]
