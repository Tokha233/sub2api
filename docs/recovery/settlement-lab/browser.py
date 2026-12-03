"""Exercise customer-entered amounts, public checkout data and a completed payment in real Chromium."""

import hashlib
import json
import mimetypes
import mmap
import re
import sys
import time
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit

import guest_client as g
from checkout_fixture import encode, setup, success
from playwright.sync_api import expect, sync_playwright
from settlement import merchant


def run(browser, app, dist, elf, label, inspect_purchase=None):
    admin, _ = setup(app)
    token = admin["access_token"]
    creds = {
        "email": "ui-" + label + "@example.test",
        "password": (g.GUEST / "synthetic-pass").read_text(),
    }
    success(
        app,
        "POST",
        "/api/v1/admin/users",
        token,
        {**creds, "role": "user", "balance": 7.25},
    )
    user = success(app, "POST", "/api/v1/auth/login", data=creds)
    uid = int(user["user"]["id"])
    cashier = merchant(app, "cashier-start")
    authority = "127.0.0.1:" + str(8081 if app == "vreference" else 8082)
    assets = {}
    states = {}
    orders = []
    errors = []
    foreign = set()
    request_log = []
    shells = set()
    popup_paths = []
    with elf.open("rb") as f, mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) as img:

        def route(route):
            req = route.request
            u = urlsplit(req.url)
            h = req.all_headers()
            p = u.path
            if u.netloc == urlsplit(cashier["base"]).netloc:
                assert p == "/submit.php"
                popup_paths.append(p)
                route.fulfill(
                    status=200,
                    content_type="text/html",
                    body="<title>Test cashier</title>",
                )
                return
            if u.netloc != authority:
                foreign.add(u.hostname)
                route.abort()
                return
            if p.startswith("/api/") or p == "/setup/status":
                r = g.call(
                    "http",
                    app,
                    Method=req.method,
                    Path=p + ("?" + u.query if u.query else ""),
                    Token=h.get("authorization", "").removeprefix("Bearer "),
                    AcceptLanguage=h.get("accept-language", ""),
                    Payload=req.post_data or "",
                )
                if (
                    req.method == "POST"
                    and p == "/api/v1/payment/orders"
                    and r["Status"] == 200
                ):
                    o = r["Body"]["data"]
                    receipt = {
                        "order": o["out_trade_no"],
                        "money": f"{o['pay_amount']:.2f}",
                        "paid": False,
                    }
                    merchant(app, "cashier-receipt", receipt)
                    orders.append((o["order_id"], receipt))
                if p.startswith("/api/v1/payment/"):
                    request_log.append((req.method, p, r["Status"]))
                if p == "/setup/status" and "Text" in r and not r.get("Body"):
                    route.fulfill(
                        status=r["Status"], content_type="text/html", body=r["Text"]
                    )
                    return
                route.fulfill(
                    status=r["Status"],
                    content_type="application/json",
                    body=encode(r.get("Body")),
                )
                return
            path = (dist / p.lstrip("/")).resolve()
            if path.is_relative_to(dist.resolve()) and path.is_file():
                b = path.read_bytes()
                if p not in assets:
                    assert img.find(b) >= 0, p
                    assets[p] = hashlib.sha256(b).hexdigest()
                route.fulfill(
                    status=200,
                    content_type=mimetypes.guess_type(path.name)[0]
                    or "application/octet-stream",
                    body=b,
                )
                return
            r = g.call("http", app, Method="GET", Path=p, Accept="text/html")
            assert r["Status"] == 200 and r["ContentSecurityPolicy"]
            shells.add(p)
            route.fulfill(
                status=200,
                headers={
                    "Content-Type": "text/html",
                    "Content-Security-Policy": r["ContentSecurityPolicy"],
                },
                body=r["Text"],
            )

        ctx = browser.new_context(
            viewport={"width": 1440, "height": 900},
            locale="en-US",
            timezone_id="UTC",
            service_workers="block",
        )
        vals = {
            "auth_user": encode(user["user"]),
            "auth_token": user["access_token"],
            "locale": "en",
            "theme": "light",
            f"user_guide_{uid}_user_v4_interactive": "true",
        }
        ctx.add_init_script(
            "for(const [k,v] of Object.entries("
            + encode(vals)
            + "))localStorage.setItem(k,v)"
        )
        ctx.route("**/*", route)
        pg = ctx.new_page()
        pg.set_default_timeout(13000)
        pg.on("pageerror", lambda e: errors.append(str(e)))

        def visit():
            pg.goto("http://" + authority + "/purchase", wait_until="domcontentloaded")

        if inspect_purchase is not None:
            measurements = inspect_purchase(pg, app, authority, token, user["access_token"])
            ctx.close()
            assert not errors, errors
            return {"measurements": measurements, "assets": assets, "served_csp_routes": sorted(shells), "blocked_outbound_hosts": sorted(foreign)}

        inp = pg.locator("input[inputmode=decimal]")
        submit = pg.locator("main button.w-full.py-3").first
        for mode in ("bonus", "discount"):
            success(
                app,
                "PUT",
                "/api/v1/admin/payment/config",
                token,
                {
                    "recharge_bonus_mode": mode,
                    "recharge_bonus_notice": "**Local promotion**",
                },
            )
            visit()
            expect(inp).to_be_visible()
            expect(pg.get_by_text("Local promotion", exact=True)).to_be_visible()
            for val in ["0.50", "9.99", "10", "20", "200.01"]:
                inp.fill(val)
                expect(inp).to_have_value(
                    str(Decimal(val).normalize()) if "." in val else val
                )
                summary = pg.locator("main .rounded-lg.bg-gray-50").all_inner_texts()
                # Capture the customer-visible quote independent of sidebars and usernames.
                section = inp.locator(
                    'xpath=ancestor::div[contains(concat(" ",normalize-space(@class)," ")," card ")][1]'
                )
                visible = section.inner_text()
                states[mode + "-" + val] = {
                    "amount_card": visible,
                    "button": submit.inner_text(),
                    "enabled": submit.is_enabled(),
                    "summary": summary,
                }
            if mode == "bonus":
                config = lambda: len(
                    [r for r in request_log if r[1] == "/api/v1/payment/config"]
                )
                before = config()
                contracts = pg.evaluate(
                    Path(__file__).with_name("billing-contracts.js").read_text()
                )
                assert contracts["store"]["shared"] and config() == before + 1, (
                    before,
                    config(),
                    contracts["store"],
                )
                contracts["store"]["config_network_requests"] = config() - before
        pg.set_viewport_size({"width": 390, "height": 844})
        inp.fill("20")
        expect(submit).to_contain_text("15.38")
        states["mobile-submit"] = {
            "label": submit.inner_text(),
            "enabled": submit.is_enabled(),
        }
        submit.click()
        deadline = time.monotonic() + 8
        while not orders and time.monotonic() < deadline:
            pg.wait_for_timeout(100)
        assert len(orders) == 1, (
            request_log[-8:],
            pg.locator("main").inner_text()[-380:],
        )
        oid, rec = orders[0]
        assert rec["money"] == "15.38"
        rec["paid"] = True
        merchant(app, "cashier-receipt", rec)
        pg.wait_for_url("**/payment/result?**", timeout=30000)
        root = pg.locator("div.max-w-md").last
        expect(root.get_by_text(rec["order"], exact=True)).to_be_visible()
        text = (
            root.inner_text()
            .replace(rec["order"], "<order>")
            .replace("#" + str(oid), "#<order>")
        )
        assert "Payment Successful" in text and "15.38" in text and "25.00" in text, (
            text
        )
        assert not pg.evaluate("localStorage.getItem('payment.recovery.current')")
        balance = g.sql(app, f"select balance from users where id={uid}")
        assert Decimal(balance) == Decimal("32.25")
        states["paid"] = {
            "result_text": text,
            "wallet": balance,
            "cashier_queries": merchant(app, "cashier-stat", {"order": rec["order"]})[
                "queries"
            ],
            "snapshot_cleared": True,
        }

        def visit_path(path):
            pg.goto("http://" + authority + path, wait_until="domcontentloaded")

        visit_path("/subscriptions")
        empty = pg.locator("main .card h3")
        expect(empty).to_be_visible()
        states["empty-subscriptions"] = empty.locator("..").inner_text()
        visit_path("/purchase?tab=subscription")
        subscribe = pg.get_by_role("button", name="Subscribe Now", exact=True).first
        expect(subscribe).to_be_visible()
        subscribe.click()

        def user_period():
            value = g.sql(
                app,
                f"select extract(epoch from starts_at),extract(epoch from expires_at),status,group_id from user_subscriptions where user_id={uid} and deleted_at is null",
            )
            starts, ends, status, gid = value.split("|")
            assert status == "active"
            return Decimal(starts), Decimal(ends), int(gid)

        prior = None
        for index, kind in enumerate(["first", "renew"], start=2):
            button = pg.get_by_role("button", name=re.compile("71[.]40")).last
            expect(button).to_be_visible()
            states["subscription-" + kind + "-quote"] = button.inner_text()
            button.click()
            deadline = time.monotonic() + 10
            while len(orders) < index and time.monotonic() < deadline:
                pg.wait_for_timeout(100)
            assert len(orders) == index, (request_log[-8:], kind)
            oid, receipt = orders[-1]
            assert receipt["money"] == "71.40"
            receipt["paid"] = True
            merchant(app, "cashier-receipt", receipt)
            pg.wait_for_url("**/payment/result?**", timeout=30000)
            root = pg.locator("div.max-w-md").last
            expect(root.get_by_text(receipt["order"], exact=True)).to_be_visible()
            text = (
                root.inner_text()
                .replace(receipt["order"], "<order>")
                .replace("#" + str(oid), "#<order>")
            )
            assert "71.40" in text and "Completed" in text, text
            current = user_period()
            days = (current[1] - (prior[1] if prior else current[0])) / Decimal(86400)
            assert (
                abs(days - 14) < Decimal("0.0001")
                and g.sql(app, f"select balance from users where id={uid}") == balance
            )
            states["subscription-" + kind + "-result"] = {
                "text": text,
                "days_added": round(float(days)),
                "wallet_unchanged": True,
            }
            visit_path("/subscriptions")
            renew = pg.get_by_role("button", name="Renew", exact=True)
            expect(renew).to_be_visible()
            card = renew.locator(
                'xpath=ancestor::div[contains(@class,"rounded-2xl")][1]'
            )
            content = card.inner_text()
            group_name = g.sql(app, f"select name from groups where id={current[2]}")
            assert group_name in content, content[:200]
            # Compare each rendered expiry to that subscription's own database clock.
            expected = pg.evaluate(
                """async ts=>{const {G:format}=await import('/assets/index-BTWvRt85.js');return format(new Date(Number(ts)*1000))}""",
                str(current[1]),
            )
            assert expected in content, (expected, content[:300])
            states["subscription-" + kind + "-card"] = {
                "group_visible": group_name in content,
                "expiry_matches_database": True,
                "renew_button": renew.inner_text(),
                "usage_bars": card.locator(".absolute.inset-y-0").count(),
                "text": content.replace(expected, "<confirmed expiry>"),
            }
            prior = current
            if kind == "first":
                renew.click()
                pg.wait_for_url("**/purchase?**")
                assert (
                    "group=" + str(current[2])
                ) in pg.url and "tab=subscription" in pg.url

        pg.clock.set_fixed_time("2026-12-03T10:00:00Z")
        group_id = current[2]
        g.sql(
            app,
            f"update groups set daily_limit_usd=10,weekly_limit_usd=20,monthly_limit_usd=30 where id={group_id}",
        )
        for scenario, start, end, status, daily in [
            ("one-day", "2026-12-03 08:00Z", "2026-12-03 23:30Z", "active", 7),
            ("tomorrow", "2026-12-01 08:00Z", "2026-12-04 23:30Z", "active", 9),
            ("later", "2026-12-01 08:00Z", "2027-01-03 23:30Z", "active", 11),
            ("expired", "2026-12-01 08:00Z", "2026-12-02 23:30Z", "expired", 2),
        ]:
            g.sql(
                app,
                f"""update user_subscriptions set starts_at='{start}',expires_at='{end}',status='{status}',
                daily_usage_usd={daily},weekly_usage_usd=17,monthly_usage_usd=33,
                daily_window_start='2026-12-03 08:00Z',weekly_window_start='2026-12-01 08:00Z',monthly_window_start='2026-12-01 08:00Z'
                where user_id={uid} and group_id={group_id}""",
            )
            visit_path("/subscriptions")
            card = (
                pg.locator("main .rounded-2xl")
                .filter(has=pg.get_by_text(group_name, exact=True))
                .first
            )
            expect(card).to_be_visible()
            bars = card.locator("div.absolute.inset-y-0").evaluate_all(
                '(xs)=>xs.map(x=>({width:x.style.width,color:Array.from(x.classList).find(c=>c.startsWith("bg-"))}))'
            )
            assert [b["width"] for b in bars] == [
                str(min(daily * 10, 100)) + "%",
                "85%",
                "100%",
            ], (scenario, bars)
            states["quota-" + scenario] = {
                "text": card.inner_text(),
                "bars": bars,
                "renew_visible": card.get_by_role(
                    "button", name="Renew", exact=True
                ).is_visible(),
            }

        ctx.close()
    assert not errors, errors
    return {
        "states": states,
        "contracts": contracts,
        "assets": assets,
        "served_csp_routes": sorted(shells),
        "blocked_outbound_hosts": sorted(foreign),
        "popup_paths": popup_paths,
        "page_errors": errors,
    }


if __name__ == "__main__":
    out, ref, test, old, new = map(Path, sys.argv[1:6])
    label = sys.argv[6]
    results = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in [("vreference", ref, old), ("latest", test, new)]:
            results[app] = run(browser, app, dist, elf, label)
            out.write_text(json.dumps(results, indent=2, ensure_ascii=False) + "\n")
        browser.close()
    for k in (
        "states",
        "contracts",
        "served_csp_routes",
        "blocked_outbound_hosts",
        "popup_paths",
        "page_errors",
    ):
        assert results["latest"][k] == results["vreference"][k], k
