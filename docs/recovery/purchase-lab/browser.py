"""Compare the purchase interface with a local merchant and controlled checkout variants."""

import copy
import hashlib
import json
import re
import sys
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "settlement-lab"))
from browser import run
from checkout_fixture import encode, success


def inspect_purchase(pg, app, authority, admin, buyer):
    origin = "http://" + authority
    payment = "/api/v1/admin/payment/config"
    previous = success(app, "GET", payment, admin)
    fields = ("help_text", "help_image_url", "recharge_bonus_notice")
    help_text = "## Purchase guide\n\n> Quote for the local buyer\n\n- First item\n- Second item\n\n[Order history](/orders)\n\n`quote`"
    options = dict(
        help_text=help_text,
        help_image_url="/logo-mark.png",
        recharge_bonus_notice="First line\nSecond line",
    )
    out = {}

    def visit(query=""):
        pg.goto(origin + "/purchase" + query, wait_until="domcontentloaded")

    def computed(selector, prop, pseudo=None):
        return pg.locator(selector).first.evaluate(
            "(el, [prop, pseudo]) => getComputedStyle(el, pseudo).getPropertyValue(prop)",
            [prop, pseudo],
        )

    try:
        success(app, "PUT", payment, admin, options)
        checkout = success(app, "GET", "/api/v1/payment/checkout-info", buyer)
        assert all(checkout.get(k) == v for k, v in options.items())
        visit()
        help_box = pg.locator(".markdown-body").filter(has_text="Purchase guide")
        expect(help_box.get_by_role("heading", name="Purchase guide")).to_be_visible()
        assert help_box.locator("li").count() == 2
        assert help_box.get_by_role("link").get_attribute("href") == "/orders"
        out["markdown"] = {
            "html": help_box.inner_html(),
            "quote_font": computed(
                ".markdown-body blockquote", "font-family", "::before"
            ),
            "list_style": computed(".markdown-body ul", "list-style-type"),
            "font_size": computed(".markdown-body", "font-size"),
            "link_decoration": computed(".markdown-body a", "text-decoration-line"),
            "code_font": computed(".markdown-body code", "font-family"),
            "bonus_breaks": pg.locator("main")
            .locator("p")
            .filter(has_text="First line")
            .locator("br")
            .count(),
        }
        assert (
            out["markdown"]["list_style"] == "disc"
            and out["markdown"]["bonus_breaks"] == 1
        )
        thumb = pg.locator('main img[src="/logo-mark.png"].cursor-pointer')
        expect(thumb).to_be_visible()
        thumb.click()
        preview = pg.locator('body > div.fixed img[src="/logo-mark.png"]')
        expect(preview).to_be_visible()
        out["image_preview"] = preview.evaluate(
            "el => ({loaded:el.complete && el.naturalWidth>0, max:getComputedStyle(el).maxWidth})"
        )
        preview.click()
        expect(preview).to_have_count(0)
        out["platforms"] = pg.evaluate("""async () => {
          const mod = await import('/assets/platformColors-Br0PjGGz.js');
          const ids = ['anthropic','openai','antigravity','gemini','grok','kimi','zhipu','deepseek',
            'minimax','opencode_go','typesafe','command_code','cline','composite','fixture-unknown',''];
          return Object.fromEntries(ids.map(id => [id,Object.fromEntries(Object.entries(mod).map(([key,fn]) => [key,fn(id)]))]));
        }""")
        assert len(out["platforms"]) == 16 and all(
            len(v) == 11 for v in out["platforms"].values()
        )
        assert (
            out["platforms"][""]["b"] == "API"
            and out["platforms"]["composite"]["b"] == "Composite"
        )

        # Only these presentation variants replace checkout-info. No purchase is submitted.
        fixture = copy.deepcopy(checkout)

        def serve(route):
            route.fulfill(
                content_type="application/json",
                body=encode({"code": 0, "data": fixture}),
            )

        pg.route(re.compile(r"/api/v1/payment/checkout-info(?:[?].*)?$"), serve)
        template = checkout["methods"]["alipay"]
        channels = ("alipay", "wxpay", "stripe", "airwallex", "fixture-channel")
        fixture["methods"] = {
            name: {
                **template,
                "display_name": "Local " + name,
                "fee_rate": i,
                "single_min": 1,
                "single_max": 10 if name == "wxpay" else 200,
            }
            for i, name in enumerate(channels)
        }
        visit()
        inp = pg.locator("main input[inputmode=decimal]")
        expect(inp).to_be_visible()
        grid = pg.get_by_test_id("payment-method-grid")
        expect(grid.locator("button")).to_have_count(5)
        icons = {}
        for name in channels:
            button = grid.get_by_role("button", name="Local " + name, exact=False)
            button.click()
            expect(button).to_have_class(re.compile("shadow-sm"))
            image = button.locator("img")
            image.evaluate("el => el.decode()")
            url = image.get_attribute("src")
            assert url.startswith("data:image/svg+xml,")
            icons[name] = {
                "sha256": hashlib.sha256(url.encode()).hexdigest(),
                "bytes": len(url.encode()),
                "dimensions": image.evaluate(
                    "el => [el.naturalWidth,el.naturalHeight]"
                ),
                "selected": button.get_attribute("class"),
                "label": button.inner_text(),
            }
        out["method_icons"] = icons
        assert len({icon["sha256"] for icon in icons.values()}) == 5
        for width in (1440, 390):
            pg.set_viewport_size({"width": width, "height": 900})
            out["method_columns_" + str(width)] = len(
                computed(
                    '[data-testid="payment-method-grid"]', "grid-template-columns"
                ).split()
            )
        assert out["method_columns_390"] == 2 and out["method_columns_1440"] == 4
        inp.fill("50")
        expect(
            grid.get_by_role("button", name="Local wxpay", exact=False)
        ).to_be_disabled()
        out["amount_50"] = dict(
            zip(
                grid.locator("button img").evaluate_all("imgs=>imgs.map(i=>i.alt)"),
                grid.locator("button").evaluate_all("bs=>bs.map(b=>b.disabled)"),
            )
        )
        fixture["methods"] = {}
        visit()
        unavailable = pg.get_by_text("Top-up is currently unavailable", exact=True)
        expect(unavailable).to_be_visible()
        out["no_channels"] = {
            "grid_count": grid.count(),
            "input_count": inp.count(),
            "message": unavailable.inner_text(),
        }
        assert (
            out["no_channels"]["grid_count"] == out["no_channels"]["input_count"] == 0
        )
        pg.set_viewport_size({"width": 1440, "height": 900})
        fixture.update(methods=checkout["methods"], balance_disabled=True)
        plan = checkout["plans"][0]
        for count in range(4):
            fixture["plans"] = [
                {**plan, "id": plan["id"] + i, "name": "Local weekly " + str(i)}
                for i in range(count)
            ]
            visit("?tab=subscription")
            subscribe = pg.get_by_role("button", name="Subscribe Now", exact=True)
            if count == 0:
                message = pg.get_by_text("No subscription plans available", exact=True)
                expect(message).to_be_visible()
                out["plans_0"] = message.inner_text()
                continue
            expect(subscribe).to_have_count(count)
            plan_grid = pg.locator("main div.grid.gap-5")
            out["plans_" + str(count)] = {
                "columns": len(
                    plan_grid.evaluate(
                        "e=>getComputedStyle(e).gridTemplateColumns.split(' ')"
                    )
                ),
                "plans": plan_grid.inner_text(),
                "top_up_tabs": pg.get_by_role(
                    "button", name="Top Up", exact=True
                ).count(),
            }
            subscribe.last.click()
            cancel = pg.get_by_role("button", name="Cancel", exact=True)
            expect(cancel).to_be_visible()
            expect(
                pg.get_by_text("Local weekly " + str(count - 1), exact=True)
            ).to_be_visible()
            cancel.click()
            expect(subscribe).to_have_count(count)
        assert [out["plans_" + str(c)]["columns"] for c in (1, 2, 3)] == [2, 2, 3]
        visit("?tab=subscription&group=" + str(plan["group_id"]))
        modal = (
            pg.locator("div.fixed")
            .filter(has=pg.get_by_role("heading", name="Select Plan"))
            .last
        )
        expect(modal).to_be_visible()
        choices = modal.get_by_role("button", name="Subscribe Now", exact=True)
        expect(choices).to_have_count(3)
        choices.nth(1).click()
        expect(modal).to_have_count(0)
        expect(
            pg.locator("main").get_by_role("heading", name="Local weekly 1", exact=True)
        ).to_be_visible()
        out["renewal_chooser"] = {
            "available_plans": 3,
            "chosen_label": "Local weekly 1",
        }

        # Exercise the same reactive settings update as the public-settings store.
        def subscription_enabled(flag):
            pg.evaluate(
                """async flag => {
                const {a: useAppStore} = await import('/assets/index-BTWvRt85.js');
                const store = useAppStore();
                store.cachedPublicSettings = {...store.cachedPublicSettings, subscription_enabled:flag};
            }""",
                flag,
            )

        subscription_enabled(False)
        unavailable = pg.get_by_text(
            "Neither top-up nor subscriptions are currently available", exact=False
        )
        expect(unavailable).to_be_visible()
        out["both_features_off"] = unavailable.inner_text()
        subscription_enabled(True)
        expect(
            pg.get_by_role("button", name="Subscribe Now", exact=True)
        ).to_have_count(3)
        fixture["balance_disabled"] = False
        visit("?tab=subscription")
        expect(
            pg.get_by_role("button", name="Subscribe Now", exact=True)
        ).to_have_count(3)
        subscription_enabled(False)
        expect(inp).to_be_visible()
        out["only_top_up"] = {
            "switcher_count": pg.get_by_role(
                "button", name="Subscribe", exact=True
            ).count(),
            "amount_input": inp.is_visible(),
        }
        assert out["only_top_up"] == {"switcher_count": 0, "amount_input": True}
        return out
    finally:
        success(app, "PUT", payment, admin, {k: previous.get(k) or "" for k in fields})


if __name__ == "__main__":
    out, ref, test, old, new = map(Path, sys.argv[1:6])
    label = sys.argv[6]
    results = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in [("vreference", ref, old), ("latest", test, new)]:
            results[app] = run(browser, app, dist, elf, label, inspect_purchase)
            out.write_text(json.dumps(results, indent=2, ensure_ascii=False) + "\n")
        browser.close()
    for field in ("measurements", "served_csp_routes", "blocked_outbound_hosts"):
        assert results["latest"][field] == results["vreference"][field], field
