"""Create a normal local redirect order, then verify its official resume link after cancellation."""

import json
import secrets
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import guest_client as g
from checkout_fixture import success


def run(app, port, visit_return=None):
    admin = g.login(app)
    login = {
        "email": "redirect-buyer@example.test",
        "password": (g.GUEST / "synthetic-pass").read_text(),
    }
    if (
        g.sql(
            app, "select count(*) from users where email='redirect-buyer@example.test'"
        )
        == "0"
    ):
        success(
            app,
            "POST",
            "/api/v1/admin/users",
            admin,
            {**login, "role": "user", "balance": 43.75},
        )
    user = success(app, "POST", "/api/v1/auth/login", data=login)
    tok = user["access_token"]
    merchant = "/api/v1/admin/payment/providers"
    name = "local redirect fixture"
    providers = success(app, "GET", merchant, admin)
    if not any(p["name"] == name for p in providers):
        success(
            app,
            "POST",
            merchant,
            admin,
            {
                "provider_key": "easypay",
                "name": name,
                "config": {
                    "pid": "local-merchant",
                    "pkey": secrets.token_hex(16),
                    "apiBase": "https://cashier.example.test",
                    "notifyUrl": "https://checkout.example.test/local-notify",
                    "returnUrl": "https://checkout.example.test/payment/result",
                },
                "supported_types": ["alipay"],
                "enabled": True,
                "payment_mode": "popup",
            },
        )
    success(
        app,
        "PUT",
        "/api/v1/admin/payment/config",
        admin,
        {
            "enabled": True,
            "enabled_payment_types": ["alipay"],
            "balance_disabled": False,
            "max_pending_orders": 8,
            "min_amount": 1,
            "max_amount": 200,
            "payment_visible_method_alipay_enabled": True,
            "payment_visible_method_alipay_source": "easypay_alipay",
        },
    )

    def balance():
        return g.sql(
            app, "select balance from users where email='redirect-buyer@example.test'"
        )

    before = balance()
    data = success(
        app,
        "POST",
        "/api/v1/payment/orders",
        tok,
        {
            "payment_type": "alipay",
            "amount": 12.35,
            "order_type": "balance",
            "is_mobile": False,
            "payment_source": "hosted_redirect",
            "return_url": f"http://127.0.0.1:{port}/payment/result",
        },
    )
    oid = data["order_id"]
    out = data["out_trade_no"]
    url = urlsplit(data["pay_url"])
    assert url.hostname == "cashier.example.test" and url.path == "/submit.php"
    params = parse_qs(url.query)
    back = urlsplit(params["return_url"][0])
    query = parse_qs(back.query)
    assert (
        back.path == "/payment/result"
        and back.netloc == f"127.0.0.1:{port}"
        and int(query["order_id"][0]) == oid
        and query["out_trade_no"] == [out]
    )
    assert data["resume_token"] and data["resume_token"] == query["resume_token"][0]
    own = success(app, "GET", f"/api/v1/payment/orders/{oid}", tok)

    def public():
        return success(
            app,
            "POST",
            "/api/v1/payment/public/orders/verify",
            data={"out_trade_no": out},
        )

    pending = public()
    assert own["status"] == pending["status"] == "PENDING" and pending["paid"] is False
    success(app, "POST", f"/api/v1/payment/orders/{oid}/cancel", tok)
    resolved = success(
        app,
        "POST",
        "/api/v1/payment/public/orders/resolve",
        data={"resume_token": query["resume_token"][0]},
    )
    canceled = public()
    assert (
        resolved["status"] == canceled["status"] == "CANCELLED"
        and resolved["id"] == oid
        and canceled["paid"] is False
    )
    assert (
        resolved["out_trade_no"] == out
        and resolved["pay_amount"] == own["pay_amount"]
        and balance() == before
    )
    if visit_return is not None:
        visit_return(oid, out, query["resume_token"][0])
    keep = lambda o: {
        k: o[k]
        for k in (
            "amount",
            "pay_amount",
            "currency",
            "fee_rate",
            "bonus_amount",
            "payment_type",
            "order_type",
            "status",
            "paid",
        )
        if k in o
    }
    return {
        "created": keep(data),
        "initial": keep(own),
        "public_pending": keep(pending),
        "public_cancelled": keep(canceled),
        "resolved": keep(resolved),
        "public_fields": sorted(canceled),
        "resolved_fields": sorted(resolved),
        "same_order_on_return": True,
        "official_resume_bound_to_order": True,
        "redirect_target": url.hostname + url.path,
        "return_path": back.path,
        "return_query_keys": sorted(query),
        "provider_query_keys": sorted(params),
        "wallet_before": before,
        "wallet_after": balance(),
    }


if __name__ == "__main__":
    result = {}
    out = Path(sys.argv[1])
    for a, p in [("vreference", 8081), ("latest", 8082)]:
        result[a] = run(a, p)
        out.write_text(json.dumps(result, indent=2) + "\n")
    assert result["vreference"] == result["latest"]
