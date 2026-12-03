"""Paired real checkout routes. SDK doubles are opt-in and cannot contact a provider."""

import json
import mimetypes
import mmap
import sys
import time
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit

import guest_client as g
from checkout_fixture import encode, setup, sha
from playwright.sync_api import expect, sync_playwright

HOST = "checkout.example.test"
KEY = "payment.recovery.current"


def observed(page, expression):
    deadline = time.monotonic() + 10
    while time.monotonic() < deadline:
        if page.evaluate(expression):
            return
        page.wait_for_timeout(75)
    raise AssertionError("Browser predicate timed out: " + expression[:80])


def run(browser, app, dist, elf, out):
    admin, user = setup(app)
    states = {}
    assets = {}
    errors = []
    csp = set()
    blocked = set()
    with (
        elf.open("rb") as fd,
        mmap.mmap(fd.fileno(), 0, access=mmap.ACCESS_READ) as img,
    ):

        def context(auth=True, snapshot=None, sdk=None, width=1440):
            ctx = browser.new_context(
                viewport={"width": width, "height": 900},
                locale="en-US",
                timezone_id="UTC",
                service_workers="block",
            )
            vals = {"theme": "light", "locale": "en"}
            if auth:
                vals.update(
                    {
                        "auth_user": encode(user["user"]),
                        "auth_token": user["access_token"],
                        f"user_guide_{user['user']['id']}_user_v4_interactive": "true",
                    }
                )
            if snapshot:
                vals[KEY] = encode(snapshot)
            ctx.add_init_script(
                "if(!sessionStorage.fixtureBoot){for(const [k,v] of Object.entries("
                + encode(vals)
                + "))localStorage.setItem(k,v);sessionStorage.fixtureBoot='1'};window.checkoutSDK=[]"
            )

            def route(route):
                req = route.request
                u = urlsplit(req.url)
                p = u.path
                h = req.all_headers()
                if u.hostname != HOST:
                    blocked.add(u.hostname)
                    route.abort()
                    return
                if p.startswith("/api/"):
                    res = g.call(
                        "http",
                        app,
                        Method=req.method,
                        Path=p + ("?" + u.query if u.query else ""),
                        Token=h.get("authorization", "").removeprefix("Bearer "),
                        AcceptLanguage=h.get("accept-language", ""),
                        Payload=req.post_data or "",
                    )
                    body = res.get("Body")
                    status = res["Status"]
                    if (
                        sdk == "stripe"
                        and p == "/api/v1/payment/config"
                        and status == 200
                    ):
                        body["data"]["stripe_publishable_key"] = (
                            "offline-publishable-fixture"
                        )
                    route.fulfill(
                        status=status,
                        content_type="application/json",
                        body=encode(body),
                    )
                    return
                path = (dist / p.lstrip("/")).resolve()
                if path.is_relative_to(dist.resolve()) and path.is_file():
                    raw = path.read_bytes()
                    if p not in assets:
                        assert img.find(raw) >= 0, p
                        assets[p] = sha(raw)
                    if not u.query and (
                        (sdk == "airwallex" and p.endswith("/vendor-misc-CMkc2-zc.js"))
                        or (
                            sdk == "stripe" and p.endswith("/vendor-stripe-DSy-tJeT.js")
                        )
                    ):
                        raw = (
                            "export * from './"
                            + path.name
                            + "?real';\n"
                            + Path(__file__)
                            .with_name("double-" + sdk + ".js")
                            .read_text()
                        ).encode()
                    route.fulfill(
                        status=200,
                        content_type=mimetypes.guess_type(path.name)[0]
                        or "application/octet-stream",
                        body=raw,
                    )
                    return
                res = g.call("http", app, Method="GET", Path=p, Accept="text/html")
                assert res["Status"] == 200 and res["ContentSecurityPolicy"], p
                csp.add(p)
                route.fulfill(
                    status=200,
                    headers={
                        "Content-Type": "text/html",
                        "Content-Security-Policy": res["ContentSecurityPolicy"],
                    },
                    body=res["Text"],
                )

            ctx.route("**/*", route)
            pg = ctx.new_page()
            pg.set_default_timeout(9000)
            pg.on("pageerror", lambda err: errors.append(str(err)))
            pg.clock.set_fixed_time("2026-12-03T10:00:00Z")
            return ctx, pg

        def visit(pg, path, params=None):
            pg.goto(
                "https://" + HOST + path + ("?" + urlencode(params) if params else ""),
                wait_until="domcontentloaded",
            )

        def record(name, value):
            states[name] = value
            print(app, name, flush=True)

        def snap(method="stripe", n=1):
            return dict(
                orderId=788000 + n,
                amount=30,
                payAmount=28.45,
                paymentType=method,
                qrCode="",
                expiresAt="2027-01-01T00:00:00Z",
                payUrl="",
                outTradeNo="UI-ORDER-" + str(n),
                clientSecret="fixture-only",
                intentId="fixture-intent",
                currency="USD",
                countryCode="US",
                paymentEnv="demo",
                paymentMode="",
                resumeToken="",
                createdAt=1796200000000,
                orderType="balance",
            )

        ctx, pg = context()
        visit(pg, "/payment/result")
        expect(pg.locator("h2").last).to_be_visible()
        contracts = pg.evaluate(Path(__file__).with_name("contracts.js").read_text())
        assert (
            contracts["snapshots"][0]
            and contracts["snapshots"][1:] == [None] * 4
            and contracts["cleared"]
        )
        print(app, "contracts", len(contracts["decisions"]), flush=True)
        ctx.close()
        for n in [1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 15]:
            ctx, pg = context(snapshot=snap(n=n))
            visit(pg, "/payment/result", {"order_id": 788000 + n, "status": "success"})
            root = pg.locator("div.max-w-md").last
            expect(root.locator("h2")).to_be_visible()
            visible = root.inner_text()
            assert ("#" + str(788000 + n) in visible) == (n != 15), (n, visible)
            record(
                "result-" + str(n),
                {
                    "text": visible,
                    "snapshotPresent": pg.evaluate(
                        "localStorage.getItem('payment.recovery.current')!==null"
                    ),
                },
            )
            ctx.close()
        ctx, pg = context(False)
        visit(pg, "/payment/result", {"status": "success"})
        expect(pg.locator("h2").last).to_be_visible()
        record(
            "anonymous-success-parameter", pg.locator("div.max-w-md").last.inner_text()
        )
        ctx.close()
        for label, route, opts, msg in [
            ("stripe-missing", "stripe", {}, "Missing order ID"),
            ("stripe-mismatched", "stripe", {"order_id": 788004}, "Missing order ID"),
            (
                "stripe-unconfigured",
                "stripe",
                {"order_id": 788001},
                "Stripe is not configured",
            ),
            ("airwallex-missing", "airwallex", {}, "Missing Airwallex"),
            (
                "airwallex-mismatched",
                "airwallex",
                {"out_trade_no": "UI-ORDER-4"},
                "Missing Airwallex",
            ),
        ]:
            ctx, pg = context(
                snapshot=snap("airwallex" if route == "airwallex" else "stripe")
                if label not in ("stripe-missing", "airwallex-missing")
                else None
            )
            visit(pg, "/payment/" + route, opts)
            el = pg.get_by_text(msg, exact=False).first
            expect(el).to_be_visible()
            record(label, el.inner_text())
            ctx.close()
        for method in ["alipay", "wxpay", "custom"]:
            ctx, pg = context(width=390 if method == "wxpay" else 1440)
            visit(
                pg,
                "/payment/qrcode",
                {"qr": "fixture:支付/123", "payment_type": method},
            )
            observed(pg, "document.querySelector('canvas')?.width===256")
            if method != "custom":
                observed(
                    pg,
                    """() => {const d=document.querySelector('canvas').getContext('2d').getImageData(104,104,48,48).data;for(let i=0;i<d.length;i+=4) if(Math.max(...d.slice(i,i+3))-Math.min(...d.slice(i,i+3))>65)return true;return false}""",
                )
            text = pg.locator("main .max-w-md").inner_text()
            record(
                "qr-" + method,
                {
                    "text": text,
                    "headings": pg.locator(
                        "header h1,header h2,main h1,main h2"
                    ).all_inner_texts(),
                    "canvas": sha(
                        pg.locator("canvas").evaluate("c=>c.toDataURL()").encode()
                    ),
                },
            )
            ctx.close()
        ctx, pg = context()
        visit(pg, "/payment/qrcode", {"pay_url": "https://wallet.example.test/local"})
        el = pg.locator("main a[target=_blank]")
        expect(el).to_be_visible()
        record(
            "new-window",
            [el.inner_text(), el.get_attribute("href"), el.get_attribute("rel")],
        )
        ctx.close()
        ctx, pg = context()
        visit(pg, "/payment/qrcode", {"expires_at": "2020-01-01T00:00:00Z"})
        el = pg.get_by_text("Order Expired", exact=True)
        expect(el).to_be_visible()
        record("expired", pg.locator("main .max-w-md").inner_text())
        ctx.close()
        ctx, pg = context()
        visit(pg, "/payment/qrcode", {"order_id": 788004})
        pg.wait_for_url("**/payment/result?**")
        expect(pg.get_by_text("#788004", exact=True)).to_be_visible()
        record("poll-completed", pg.locator("div.max-w-md").last.inner_text())
        ctx.close()
        ctx, pg = context()
        visit(pg, "/payment/qrcode", {"order_id": 788018})
        pg.get_by_role("button", name="Cancel Order").click()
        pg.wait_for_url("**/purchase")
        record(
            "cancel-through-browser",
            g.sql(app, "select status from payment_orders where id=788018"),
        )
        assert states["cancel-through-browser"] == "CANCELLED"
        ctx.close()
        for label, query, msg in [
            ("missing", {}, "missing the resume token"),
            (
                "error",
                {"error": "local_error", "message": "Offline callback declined"},
                "Offline callback declined",
            ),
        ]:
            ctx, pg = context(False)
            visit(pg, "/auth/wechat/payment/callback", query)
            el = pg.locator(".card p").first
            expect(el).to_contain_text(msg)
            record("wechat-" + label, el.inner_text())
            ctx.close()
        for label, path in [
            ("resume", "?redirect=%2Fpayment%3Fplan%3D7&wechat_resume_token=fixture"),
            (
                "fragment",
                "?amount=50#openid=fixture-user&amount=12.5&redirect=%2Forders&payment_type=wxpay",
            ),
            (
                "external-fallback",
                "?openid=fixture-user&redirect=https%3A%2F%2Fexternal.example.test%2F",
            ),
        ]:
            ctx, pg = context()
            visit(pg, "/auth/wechat/payment/callback" + path)
            pg.wait_for_url("**/*wechat_resume=1*")
            u = urlsplit(pg.url)
            record(
                "wechat-" + label,
                {
                    "path": u.path,
                    "keys": sorted(parse_qs(u.query)),
                    "amount": parse_qs(u.query).get("amount"),
                    "plan": parse_qs(u.query).get("plan"),
                },
            )
            ctx.close()
        for method in ["stripe", "airwallex"]:
            ctx, pg = context(snapshot=snap(method), sdk=method)
            visit(pg, "/payment/" + method, {"order_id": 788001})
            if method == "stripe":
                el = pg.locator("#stripe-payment-element")
                expect(el).to_be_visible()
                pg.locator("button.btn-stripe").click()
                observed(pg, "window.checkoutSDK.some(x=>x.name==='confirm')")
            else:
                observed(pg, "window.checkoutSDK.some(x=>x.name==='redirect')")
            sdk_data = pg.evaluate("window.checkoutSDK")
            css = pg.evaluate(
                "!!document.querySelector('link[href*=vendor-misc-DB0Q8XAf]')"
            )
            if method == "airwallex":
                assert css and sdk_data[-1]["options"]["successUrl"].endswith(
                    "order_id=788001&out_trade_no=UI-ORDER-1"
                )
            record(method + "-local-sdk", {"calls": sdk_data, "vendor_css_link": css})
            ctx.close()
        ctx, pg = context(snapshot=snap())
        visit(pg, "/payment/result", {"order_id": 788001})
        hdr = pg.locator("div.max-w-md h2").last
        expect(hdr).to_have_text("Payment Processing")
        balance = lambda: g.sql(
            app, "select balance from users where email='orders-reader@example.test'"
        )
        before = balance()
        try:
            g.sql(
                app,
                "update payment_orders set status='COMPLETED' where id=788001 and status='PENDING'",
            )
            expect(hdr).to_have_text("Payment Successful", timeout=14000)
            assert balance() == before and not pg.evaluate(
                "localStorage.getItem('payment.recovery.current')"
            )
            record(
                "poll-after-database-transition",
                {
                    "title": hdr.inner_text(),
                    "same_wallet": True,
                    "snapshot_cleared": True,
                },
            )
        finally:
            ctx.close()
            g.sql(
                app,
                "update payment_orders set status='PENDING' where id=788001 and status='COMPLETED'",
            )
        from checkout_return import run as create_redirect_order

        def follow_return(oid, number, resume):
            ctx, pg = context(False)
            visit(
                pg,
                "/payment/result",
                {"order_id": oid, "out_trade_no": number, "resume_token": resume},
            )
            root = pg.locator("div.max-w-md").last
            expect(root.get_by_text(number, exact=True)).to_be_visible()
            assert root.get_by_text(
                "#" + str(oid), exact=True
            ).is_visible() and not pg.evaluate("localStorage.getItem('auth_token')")
            record(
                "anonymous-official-return",
                root.inner_text()
                .replace(number, "<order number>")
                .replace("#" + str(oid), "#<order>"),
            )
            ctx.close()

        checkout = create_redirect_order(
            app, 8081 if app == "vreference" else 8082, follow_return
        )
    assert not errors, errors
    return {
        "states": states,
        "checkout": checkout,
        "contracts": contracts,
        "assets": assets,
        "routes_with_csp": sorted(csp),
        "external_requests_blocked": sorted(blocked),
        "page_errors": errors,
    }


if __name__ == "__main__":
    out, ref, compiled, old, new = map(Path, sys.argv[1:])
    results = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in [("vreference", ref, old), ("latest", compiled, new)]:
            results[app] = run(b, app, dist, elf, out)
            out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n")
        b.close()
    for k in (
        "states",
        "checkout",
        "contracts",
        "routes_with_csp",
        "page_errors",
        "external_requests_blocked",
    ):
        assert results["latest"][k] == results["vreference"][k], k
