"""Exercise synthetic historic orders and independently count the published revenue fields."""

import json
import sys
from collections import Counter, defaultdict
from datetime import date, timedelta
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

import guest_client as guest
from checkout_fixture import api, success

MANAGE = "/api/v1/admin/payment/dashboard"
PREFIX = "period-sample-"


def money(n):
    return float(n.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def check_dashboard(app, token, days):
    path = MANAGE + ("?days=" + str(days) if days is not None else "")
    result = success(app, "GET", path, token)
    span = days if isinstance(days, int) and days > 0 else 30
    today = date.fromisoformat(guest.sql(app, "select current_date::text"))
    rows = json.loads(
        guest.sql(
            app,
            f"""select coalesce(json_agg(x),'[]') from (
        select user_id, user_email, paid_at::date as day, payment_type, pay_amount::text,
               upper(coalesce(nullif(provider_snapshot->>'currency',''),'CNY')) as currency
        from payment_orders where status in ('PAID','COMPLETED','RECHARGING')
          and paid_at >= now() - interval '{span} days'
        ) x""",
        )
    )
    pending = int(
        guest.sql(app, "select count(*) from payment_orders where status='PENDING'")
    )
    totals, todays, counts, daily_counts, method_counts = [Counter() for _ in range(5)]
    daily, methods, users = [defaultdict(Counter) for _ in range(3)]
    for row in rows:
        cur, value, day = (
            row["currency"],
            Decimal(row["pay_amount"]),
            date.fromisoformat(row["day"]),
        )
        totals[cur] += value
        counts[cur] += 1
        if day == today:
            todays[cur] += value
        daily[day][cur] += value
        daily_counts[day] += 1
        methods[row["payment_type"]][cur] += value
        method_counts[row["payment_type"]] += 1
        users[cur][(row["user_id"], row["user_email"])] += value

    def amounts(counter):
        return {key: money(value) for key, value in counter.items()}

    expected = dict(
        today_amount=amounts(todays),
        today_count=daily_counts[today],
        total_amount=amounts(totals),
        total_count=len(rows),
        pending_orders=pending,
        avg_amount={cur: money(amt / counts[cur]) for cur, amt in totals.items()},
        payment_methods=[
            dict(type=k, count=method_counts[k], amount=amounts(methods[k]))
            for k in sorted(methods)
        ],
        daily_series=[],
        top_users={},
    )
    for offset in reversed(range(span)):
        day = today - timedelta(days=offset)
        expected["daily_series"].append(
            dict(
                date=day.isoformat(),
                count=daily_counts[day],
                amount=amounts(daily[day]),
            )
        )
    for cur, ranks in users.items():
        assert len(ranks.values()) == len(set(ranks.values())), (
            "fixture rankings must be unambiguous"
        )
        expected["top_users"][cur] = [
            dict(user_id=uid, email=email, amount=money(value))
            for (uid, email), value in ranks.most_common(10)
        ]
    assert result == expected, (
        days,
        {k: (result[k], v) for k, v in expected.items() if result.get(k) != v},
    )
    return result


def seed(app, token):
    assert guest.sql(app, "select current_database()") == "app_" + app
    # These rows have isolated test identities, distinct totals and stable ages away from a window edge.
    known = []
    for i in range(12):
        email = f"rank-{i:02}@example.test"
        if guest.sql(app, f"select count(*) from users where email='{email}'") == "0":
            success(
                app,
                "POST",
                "/api/v1/admin/users",
                token,
                dict(
                    email=email,
                    password=(guest.GUEST / "synthetic-pass").read_text(),
                    role="user",
                ),
            )
        known.append(
            (int(guest.sql(app, f"select id from users where email='{email}'")), email)
        )
    cases = [("PAID", "USD", 0, 100 + i, "stripe", i) for i in range(12)] + [
        ("COMPLETED", "USD", 6, 3.14, "stripe", 11),
        ("RECHARGING", "EUR", 1, 17.81, "airwallex", 0),
        ("COMPLETED", "EUR", 8, 33.47, "stripe", 1),
        ("PAID", "JPY", 29, 1300, "stripe", 7),
        ("PAID", "JPY", 31, 1500, "stripe", 8),
        ("COMPLETED", "USD", 89, 12.21, "stripe", 2),
        ("COMPLETED", "EUR", 91, 77, "stripe", 11),
        ("PENDING", "EUR", 120, 27, "stripe", 5),
        ("FAILED", "USD", 0, 22, "stripe", 7),
        ("PARTIALLY_REFUNDED", "EUR", 2, 9, "stripe", 6),
    ]
    guest.sql(
        app, "delete from payment_orders where left(out_trade_no,14)='period-sample-'"
    )
    for i, (status, cur, age, amount, method, actor) in enumerate(cases):
        uid, email = known[actor]
        guest.sql(
            app,
            f"""insert into payment_orders(user_id,user_email,user_name,amount,pay_amount,payment_type,status,
          out_trade_no,recharge_code,paid_at,provider_snapshot,expires_at,created_at,updated_at)
          values({uid},'{email}','period test',777,{amount},'{method}','{status}','{PREFIX}{i}','{PREFIX}{i}',
          current_date - interval '{age} days' + interval '1 minute','{{"currency":"{cur}"}}',now(),now(),now())""",
        )
    return len(cases)


def run(app):
    token = guest.login(app)
    # A second invocation removes only this lab's synthetic historic rows before measuring the six settlement orders.
    guest.sql(
        app, "delete from payment_orders where left(out_trade_no,14)='period-sample-'"
    )
    after = check_dashboard(app, token, 7)
    assert after["total_amount"] == {"CNY": 81.65} and after["total_count"] == 2
    count = seed(app, token)
    periods = {
        str(days): check_dashboard(app, token, days)
        for days in [1, 7, 30, 90, None, 0, "invalid"]
    }
    assert periods["None"] == periods["0"] == periods["invalid"] == periods["30"]
    assert len(periods["7"]["top_users"]["USD"]) == 10
    return dict(after_settlement=after, synthetic_cases=count, periods=periods)


if __name__ == "__main__":
    results = {}
    for app in ("vreference", "latest"):
        results[app] = run(app)
        Path(sys.argv[1]).write_text(json.dumps(results, indent=2) + "\n")
    assert results["latest"] == results["vreference"]
