"""Settle ordinary local merchant orders through the running application's verification API."""

import argparse
import json
import time
from decimal import Decimal
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import guest_client as guest

# The checkout lab supplies the checked no-NIC guest transport and disposable login.
from checkout_fixture import acknowledge_local_fixture, api, success


def merchant(app, action, receipt=None):
    result = guest.call(action, app, Payload=json.dumps(receipt or {}))
    assert not result.get("Error"), result.get("Error")
    return result["Body"]


def settle(app, run):
    port = {"vreference": 8081, "latest": 8082}[app]
    assert guest.sql(app, "select current_database()") == "app_" + app
    acknowledge_local_fixture(app)
    admin = guest.login(app)
    password = (guest.GUEST / "synthetic-pass").read_text()
    login = {"email": f"cashier-{run}@example.test", "password": password}
    success(
        app,
        "POST",
        "/api/v1/admin/users",
        admin,
        {**login, "role": "user", "balance": 11.25},
    )
    user = success(app, "POST", "/api/v1/auth/login", data=login)
    token = user["access_token"]
    uid = int(user["user"]["id"])
    cashier = merchant(app, "cashier-start")
    pay = "/api/v1/payment"
    manage = "/api/v1/admin/payment"

    def configure(**opts):
        return success(app, "PUT", manage + "/config", admin, opts)

    old = success(app, "GET", manage + "/providers", admin)
    provider = {
        "provider_key": "easypay",
        "name": "Isolated settlement merchant",
        "config": {
            "pid": "test-merchant",
            "pkey": cashier["key"],
            "apiBase": cashier["base"],
            "notifyUrl": "http://checkout.example.test/notify",
            "returnUrl": "http://checkout.example.test/payment/result",
        },
        "supported_types": ["alipay"],
        "enabled": True,
        "payment_mode": "popup",
        "refund_enabled": True,
        "allow_user_refund": True,
    }
    matches = [p for p in old if p["name"] == provider["name"]]
    if not matches:
        success(app, "POST", manage + "/providers", admin, provider)
    else:
        success(
            app, "PUT", manage + "/providers/" + str(matches[0]["id"]), admin, provider
        )
    configure(
        enabled=True,
        enabled_payment_types=["alipay"],
        balance_disabled=False,
        min_amount=1,
        max_amount=200,
        max_pending_orders=20,
        balance_recharge_multiplier=1.25,
        recharge_fee_rate=2.5,
        subscription_usd_to_cny_rate=7,
        recharge_bonus_mode="bonus",
        recharge_bonus_tiers=[
            {"min_amount": 10, "bonus_percent": 10},
            {"min_amount": 20, "bonus_percent": 25},
        ],
        payment_visible_method_alipay_enabled=True,
        payment_visible_method_alipay_source="easypay_alipay",
    )
    group = success(
        app,
        "POST",
        "/api/v1/admin/groups",
        admin,
        {
            "name": "settlement-" + run,
            "platform": "openai",
            "subscription_type": "subscription",
            "rate_multiplier": 1,
        },
    )
    gid = int(group["id"])
    plan = success(
        app,
        "POST",
        manage + "/plans",
        admin,
        {
            "name": "Two fixture weeks " + run,
            "group_id": gid,
            "price": 9.95,
            "currency": "USD",
            "validity_days": 2,
            "validity_unit": "weeks",
            "for_sale": True,
        },
    )

    def wallet():
        return Decimal(guest.sql(app, f"select balance from users where id={uid}"))

    def sub():
        result = guest.sql(
            app,
            f"select extract(epoch from starts_at), extract(epoch from expires_at),status from user_subscriptions where user_id={uid} and group_id={gid} and deleted_at is null",
        )
        if not result:
            return None
        start, expire, status = result.split("|")
        return Decimal(start), Decimal(expire), status

    def data_for(amt, typ):
        data = {
            "payment_type": "alipay",
            "order_type": typ,
            "is_mobile": False,
            "amount": amt,
            "payment_source": "hosted_redirect",
            "return_url": f"http://127.0.0.1:{port}/payment/result",
        }
        if typ == "subscription":
            data["plan_id"] = plan["id"]
        return data

    def state(oid):
        sql = f"""select status,amount,pay_amount,bonus_amount,fee_rate,(paid_at is not null),(completed_at is not null),
        (select count(*) from redeem_codes r where r.code=p.recharge_code and r.status='used' and r.used_by={uid}),
        coalesce(subscription_days,0) from payment_orders p where id={oid}"""
        keys = [
            "status",
            "amount",
            "pay_amount",
            "bonus_amount",
            "fee_rate",
            "paid_timestamp",
            "completed_timestamp",
            "used_redeem_codes",
            "subscription_days",
        ]
        return dict(zip(keys, guest.sql(app, sql).split("|"), strict=True))

    receipts = {}

    def one(label, amount, typ="balance", by_resume=False):
        wallet_before = wallet()
        sub_before = sub()
        order = success(app, "POST", pay + "/orders", token, data_for(amount, typ))
        oid = int(order["order_id"])
        number = order["out_trade_no"]
        url = urlsplit(order["pay_url"])
        params = parse_qs(url.query)
        assert (
            url.path == "/submit.php"
            and url.netloc == urlsplit(cashier["base"]).netloc
            and params["out_trade_no"] == [number]
        )
        money = params["money"][0]
        receipts[label] = (oid, number, money)
        receipt = {"order": number, "money": money, "paid": False}
        merchant(app, "cashier-receipt", receipt)

        def queries():
            return merchant(app, "cashier-stat", {"order": number})["queries"]

        private = lambda: success(
            app, "POST", pay + "/orders/verify", token, {"out_trade_no": number}
        )
        public = lambda: success(
            app, "POST", pay + "/public/orders/verify", data={"out_trade_no": number}
        )
        resolved = lambda: success(
            app,
            "POST",
            pay + "/public/orders/resolve",
            data={"resume_token": order["resume_token"]},
        )
        pending = public()
        assert pending["status"] == "PENDING" and not pending["paid"] and queries() == 0
        assert (
            private()["status"] == "PENDING"
            and queries() >= 1
            and wallet() == wallet_before
        )
        initial = state(oid)
        q0 = queries()
        receipt["paid"] = True
        merchant(app, "cashier-receipt", receipt)
        paid = (resolved if by_resume else private)()
        for _ in range(20):
            if state(oid)["status"] == "COMPLETED":
                break
            time.sleep(0.1)
        final = state(oid)
        assert paid["status"] == "COMPLETED" and final["status"] == "COMPLETED", (
            app,
            label,
            paid["status"],
            final["status"],
            queries(),
        )
        q1 = queries()
        assert q1 > q0 and public()["paid"] is True
        assert (
            private()["status"] == resolved()["status"] == "COMPLETED"
            and queries() == q1
        )
        assert state(oid) == final and Decimal(money) == Decimal(final["pay_amount"])
        delta = wallet() - wallet_before
        period = None
        if typ == "balance":
            assert (
                delta == Decimal(final["amount"]) and final["used_redeem_codes"] == "1"
            ), (label, delta, final)
        else:
            assert delta == 0
            current = sub()
            assert current and current[2] == "active"
            period = (
                current[1] - (sub_before[1] if sub_before else current[0])
            ) / Decimal(86400)
            assert abs(period - 14) < Decimal("0.0001"), (period, current)
        actions = guest.sql(
            app,
            f"select action,count(*) from payment_audit_logs where order_id='{oid}' group by action order by action",
        ).splitlines()
        result = {
            "submitted": str(amount),
            "order_type": typ,
            "merchant_charge": money,
            "before": initial,
            "after": final,
            "wallet_before": str(wallet_before),
            "wallet_after": str(wallet()),
            "wallet_delta": str(delta),
            "entitlement_days_added": round(float(period)) if period else None,
            "queries_before_payment": q0,
            "queries_after_payment": q1,
            "paid_lookup": "resume" if by_resume else "owner",
            "audit": actions,
        }
        print(app, label, final["status"], money, delta, flush=True)
        return result

    result = {}

    def order_count():
        return guest.sql(
            app, f"select count(*) from payment_orders where user_id={uid}"
        )

    for label, opts in [
        ("under-minimum", data_for(0.50, "balance")),
        ("over-maximum", data_for(200.01, "balance")),
    ]:
        count = order_count()
        before = wallet()
        code, body = api(app, "POST", pay + "/orders", token, opts)
        assert code == 400 and order_count() == count and wallet() == before
        result[label] = {
            "http": code,
            "reason": body.get("reason"),
            "new_orders": 0,
            "wallet_delta": "0",
        }
    plan_path = manage + "/plans/" + str(plan["id"])
    success(app, "PUT", plan_path, admin, {"for_sale": False})
    count = order_count()
    code, body = api(
        app, "POST", pay + "/orders", token, data_for(9.95, "subscription")
    )
    assert code in (400, 403, 404) and order_count() == count
    result["plan-off-sale"] = {
        "http": code,
        "reason": body.get("reason"),
        "new_orders": 0,
    }
    success(app, "PUT", plan_path, admin, {"for_sale": True})
    for label, amount in [("below-tier", 9.99), ("first-tier", 10), ("upper-tier", 20)]:
        result[label] = one(label, amount, by_resume=label == "first-tier")
    configure(recharge_bonus_mode="discount")
    result["discount"] = one("discount", 20, by_resume=True)
    result["first-subscription"] = one("first-subscription", 9.95, "subscription")
    result["renewal"] = one("renewal", 9.95, "subscription", True)
    expected = {
        "below-tier": ("12.49", "10.24", "0.00"),
        "first-tier": ("13.75", "10.25", "1.25"),
        "upper-tier": ("31.25", "20.50", "6.25"),
        "discount": ("25.00", "15.38", "6.25"),
        "first-subscription": ("9.95", "71.40", "0.00"),
        "renewal": ("9.95", "71.40", "0.00"),
    }
    for label, values in expected.items():
        actual = result[label]["after"]
        assert (
            tuple(actual[k] for k in ("amount", "pay_amount", "bonus_amount")) == values
        )
    assert sub()[2] == "active"
    result["wallet_end"] = str(wallet())
    result["active_entitlements"] = guest.sql(
        app,
        f"select count(*) from user_subscriptions where user_id={uid} and group_id={gid} and status='active'",
    )
    scoped = success(app, "GET", "/api/v1/subscriptions/active", token)
    result["active_api_matches"] = sum(1 for row in scoped if row["group_id"] == gid)
    assert result["active_entitlements"] == "1" and result["active_api_matches"] == 1

    def refund(
        label,
        order_label,
        amount,
        expect_charge,
        expect_debit,
        *,
        decline=False,
        via_user=False,
    ):
        oid, number, money = receipts[order_label]
        start = wallet()
        interval = sub()
        target = manage + "/orders/" + str(oid) + "/refund"
        body = {
            "reason": "local merchant refund",
            "deduct_balance": True,
            "amount": amount,
        }
        if via_user:
            success(
                app,
                "POST",
                pay + "/orders/" + str(oid) + "/refund-request",
                token,
                {"reason": "Requested fixture reversal"},
            )
        if decline:
            merchant(
                app,
                "cashier-receipt",
                {"order": number, "money": money, "paid": True, "reject_refund": True},
            )
        http, reply = api(app, "POST", target, admin, body)
        order = state(oid)
        stat = merchant(app, "cashier-stat", {"order": number})
        end = wallet()
        if decline:
            assert not stat.get("refunds") and end == start, (label, http, order)
            assert order["status"] == "COMPLETED" and (
                http != 200 or not reply.get("data", {}).get("success")
            ), (label, http, order)
        else:
            assert (
                http == 200
                and reply["data"]["success"]
                and stat["refunds"] == [expect_charge]
            ), (label, http, stat)
            assert start - end == Decimal(expect_debit), (label, start, end)
            assert order["status"] in ("PARTIALLY_REFUNDED", "REFUNDED")
        days = None
        if order_label == "renewal":
            days = (interval[1] - sub()[1]) / Decimal(86400)
            assert days == 14
        code, duplicate = (
            api(app, "POST", target, admin, body) if not decline else (None, {})
        )
        assert wallet() == end
        if not decline:
            assert code != 200 and merchant(app, "cashier-stat", {"order": number})[
                "refunds"
            ] == [expect_charge]
        reason = reply.get("reason", "") if http >= 400 else ""
        result[label] = {
            "http": http,
            "reason": reason,
            "order_status": order["status"],
            "merchant_refunds": stat.get("refunds", []),
            "wallet_before": str(start),
            "wallet_after": str(end),
            "wallet_debited": str(start - end),
            "subscription_days_removed": int(days) if days is not None else None,
            "repeat_http": code,
            "user_requested": via_user,
            "redeem_receipts": order["used_redeem_codes"],
        }
        print(app, label, http, order["status"], start - end, flush=True)

    refund("partial-bonus-refund", "upper-tier", 12.50, "8.20", "12.50", via_user=True)
    refund("full-discount-refund", "discount", 25, "15.38", "25")
    refund("merchant-declines", "below-tier", 12.49, None, "0", decline=True)
    oid, number, money = receipts["below-tier"]
    merchant(app, "cashier-receipt", {"order": number, "money": money, "paid": True})
    refund("refund-after-decline", "below-tier", 12.49, "10.24", "12.49")
    refund("renewal-refund", "renewal", 9.95, "71.40", "0")
    result["wallet_after_refunds"] = str(wallet())
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("run")
    args = parser.parse_args()
    assert args.run.isascii() and args.run.isalnum() and len(args.run) <= 20
    result = {}
    for app in ["vreference", "latest"]:
        result[app] = settle(app, args.run)
        args.output.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    assert result["latest"] == result["vreference"]
