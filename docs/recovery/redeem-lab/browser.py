"""Compare user redemptions and administrative code management in real Chromium."""

import csv
import hashlib
import json
import mimetypes
import mmap
import sys
from contextlib import contextmanager
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit

import guest_client as g
from checkout_fixture import encode, success
from fixture import prepare
from playwright.sync_api import expect, sync_playwright


@contextmanager
def page_for(browser, app, dist, elf, identity, assets, log, language="en"):
    authority = "127.0.0.1:" + ("8081" if app == "vreference" else "8082")
    actor = identity["user"]
    context = browser.new_context(
        viewport={"width": 1440, "height": 960},
        locale="en-US",
        timezone_id="UTC",
        service_workers="block",
    )
    config = {
        "auth_user": encode(actor),
        "auth_token": identity["access_token"],
        "locale": language,
        "theme": "light",
        f"{actor['role']}_guide_{actor['id']}_{actor['role']}_v4_interactive": "true",
    }
    context.add_init_script(
        "for (const [k,v] of Object.entries("
        + encode(config)
        + ")) localStorage.setItem(k,v)"
    )
    errors = []
    with (
        elf.open("rb") as f,
        mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) as image,
    ):

        def route(route):
            request = route.request
            url = urlsplit(request.url)
            if url.netloc != authority:
                route.abort()
                return
            path = url.path
            if path.startswith("/api/") or path == "/setup/status":
                headers = request.all_headers()
                response = g.call(
                    "http",
                    app,
                    Method=request.method,
                    Path=path + ("?" + url.query if url.query else ""),
                    Token=headers.get("authorization", "").removeprefix("Bearer "),
                    AcceptLanguage=headers.get("accept-language", ""),
                    Payload=request.post_data or "",
                )
                if "/redeem" in path:
                    log.append((request.method, path, response["Status"]))
                if response.get("ContentType", "").startswith("text/"):
                    route.fulfill(
                        status=response["Status"],
                        content_type=response["ContentType"],
                        body=response.get("Text", ""),
                    )
                else:
                    route.fulfill(
                        status=response["Status"],
                        content_type="application/json",
                        body=encode(response.get("Body")),
                    )
                return
            file = (dist / path.lstrip("/")).resolve()
            if file.is_relative_to(dist.resolve()) and file.is_file():
                raw = file.read_bytes()
                if path not in assets:
                    assert image.find(raw) >= 0, path
                    assets[path] = hashlib.sha256(raw).hexdigest()
                route.fulfill(
                    content_type=mimetypes.guess_type(file.name)[0]
                    or "application/octet-stream",
                    body=raw,
                )
                return
            shell = g.call("http", app, Method="GET", Path=path, Accept="text/html")
            assert shell["Status"] == 200 and shell["ContentSecurityPolicy"]
            route.fulfill(
                headers={
                    "Content-Type": "text/html",
                    "Content-Security-Policy": shell["ContentSecurityPolicy"],
                },
                body=shell["Text"],
            )

        context.route("**/*", route)
        pg = context.new_page()
        pg.set_default_timeout(10000)
        pg.on("pageerror", lambda e: errors.append(str(e)))
        try:
            yield pg, "http://" + authority
        finally:
            context.close()
        assert not errors, errors


def checked_shape(locator):
    return locator.evaluate("""root => [root, ...root.querySelectorAll('*')].map(el => [
        el.tagName, el.getAttribute('class'), el.getAttribute('type'), el.getAttribute('role'), el.getAttribute('aria-label')
    ])""")


def exercise_customer(pg, origin, fixture):
    pg.goto(origin + "/redeem")
    main = pg.locator("main")
    code = main.locator("input#code")
    submit = main.locator("form button[type=submit]")
    empty = pg.get_by_text("Your redemption history will appear here", exact=True)
    expect(empty).to_be_visible()
    expect(submit).to_be_disabled()
    body = main.locator("div.mx-auto.max-w-5xl")
    out = {"empty_dom": checked_shape(body), "permissions": fixture["permission"]()}
    for width in [1440, 390]:
        pg.set_viewport_size({"width": width, "height": 900})
        out["layout_" + str(width)] = body.evaluate(
            "el=>({width:el.getBoundingClientRect().width,max:getComputedStyle(el).maxWidth, full:document.documentElement.scrollWidth})"
        )
    assert out["layout_390"]["full"] == 390
    pg.set_viewport_size({"width": 1440, "height": 960})
    previous = None
    gid = fixture["group"]["id"]
    minted = set()
    for kind, options, wallet, concurrency in [
        ("balance", {}, 17.25, 3),
        ("concurrency", {}, 17.25, 5),
        ("first", {"group_id": gid, "validity_days": 7}, 17.25, 5),
        ("extend", {"group_id": gid, "validity_days": 3}, 17.25, 5),
    ]:
        typ = kind if kind in ("balance", "concurrency") else "subscription"
        (record,) = fixture["generate"](
            typ,
            12.50 if kind == "balance" else 2 if kind == "concurrency" else 0,
            **options,
        )
        minted.add(record["id"])
        code.fill(" " + record["code"] + " ")
        submit.click()
        expect(code).to_have_value("")
        expect(main.get_by_text(record["code"][:8] + "...", exact=True)).to_be_visible()
        hero = body.locator(":scope > div").first
        expect(hero).to_contain_text("$" + format(wallet, ".2f"))
        current = fixture["ledger"]()
        assert (
            current
            == fixture["profile"]()
            == {"balance": wallet, "concurrency": concurrency}
        )
        history = fixture["history"]()["items"][0]
        assert history["id"] == record["id"] and history["status"] == "used"
        result = main.locator("div.card.border-emerald-200")
        out[kind] = {
            "profile": current,
            "hero": hero.inner_text(),
            "result": result.inner_text(),
            "fields": sorted(history),
        }
        if typ == "subscription":
            start, end = fixture["entitlement"]()
            days = (end - (previous or start)) / Decimal(86400)
            assert abs(days - options["validity_days"]) < Decimal(".0001")
            out[kind]["days_added"] = round(days)
            previous = end
    code.fill(record["code"])
    submit.click()
    failed = main.locator("div.card.border-red-200")
    expect(failed).to_be_visible()
    out["already_used"] = {
        "message": failed.inner_text(),
        "profile": fixture["ledger"](),
    }
    assert fixture["ledger"]() == current and fixture["entitlement"]()[1] == previous
    fixture["seed_history"]()
    out["history_api"] = fixture["assert_history"](minted)
    pg.reload()
    history = main.locator("div.card.overflow-hidden.shadow-sm")
    expect(
        history.get_by_text("Fixture service credit adjustment", exact=True)
    ).to_be_visible()
    pager = history.locator("select")
    rows = history.locator("div.group.relative")
    expect(rows).to_have_count(20)
    out["page1"] = {
        "rows": rows.count(),
        "adjustment": rows.first.inner_text().replace(
            rows.first.locator(".text-xs").first.inner_text(), "<date>"
        ),
        "row_dom": checked_shape(rows.first),
        "total": history.locator("select")
        .locator("../..")
        .locator("span")
        .first.inner_text(),
    }
    assert "$-1.25" in out["page1"]["adjustment"], out["page1"]["adjustment"]
    history.get_by_role("button", name="Next", exact=True).click()
    expect(rows).to_have_count(8)
    out["page2"] = {
        "rows": rows.count(),
        "next_disabled": history.get_by_role(
            "button", name="Next", exact=True
        ).is_disabled(),
    }
    pager.select_option("50")
    expect(rows).to_have_count(28)
    out["size50"] = {
        "rows": rows.count(),
        "previous_disabled": history.get_by_role(
            "button", name="Previous", exact=True
        ).is_disabled(),
    }
    assert fixture["ledger"]() == {"balance": 21.75, "concurrency": 5}
    out["final_profile"] = fixture["profile"]()
    out["code_lifecycle"] = fixture["audit_codes"]()
    out["return_days"] = fixture["reduce_subscription"]()
    return out


def exercise_admin(pg, origin, fixture, app, label):
    badge_examples = {
        "普通": "普通",
        "abcdefghij": "abcdefghij",
        "abcdefghijk": "abcdefghij…",
        "一二三四五六七八九十甲": "一二三四五六七八九十…",
        "123456789🙂甲": "123456789🙂…",
        "123456789e\u0301": "123456789e…",
    }
    admin_token = fixture["admin"]["access_token"]
    existing = {
        row["name"]
        for row in success(app, "GET", "/api/v1/admin/groups/all", admin_token)
    }
    for name in sorted(badge_examples.keys() - existing):
        success(
            app,
            "POST",
            "/api/v1/admin/groups",
            admin_token,
            {
                "name": name,
                "platform": "openai",
                "rate_multiplier": 1,
                "subscription_type": "subscription",
            },
        )
    pg.goto(origin + "/admin/redeem")
    main = pg.locator("main")
    hero = main.get_by_test_id("redeem-hero")
    expect(hero.get_by_text("Current results", exact=True)).to_be_visible()
    search = main.locator("input[type=text]").first
    search.fill("local-" + label + "-history-")
    checks = main.locator('[data-test="select-code"]')
    expect(hero.locator("p.tabular-nums").first).to_have_text("23")
    out = {"hero_dom": checked_shape(hero)}
    expect(checks.first).to_be_visible()
    checks.first.check()
    expect(hero.locator("p.tabular-nums").last).to_have_text("1")
    toggles = main.locator("button[aria-haspopup=listbox],button.select-trigger")
    # Navigate to page two before changing a filter.
    main.locator("button.pagination-nav-button-next:visible").click()
    expect(checks).to_have_count(3)
    toggles.first.click()
    pg.get_by_role("option", name="Balance", exact=True).click()
    expect(hero.locator("p.tabular-nums").last).to_have_text("0")
    expect(checks).to_have_count(20)
    out["filter_reset"] = {
        "page_rows": checks.count(),
        "selected": hero.locator("p.tabular-nums").last.inner_text(),
    }
    checks.nth(0).check()
    checks.nth(1).check()
    main.locator('[data-test="batch-update-open"]').click()
    form = pg.locator('[data-test="batch-update-form"]')
    form.locator('[data-test="batch-field-notes"]').check()
    form.locator('[data-test="batch-notes-input"]').fill("Updated via the code manager")
    form.locator('[data-test="batch-update-submit"]').click()
    expect(form).to_have_count(0)
    expect(hero.locator("p.tabular-nums").last).to_have_text("0")
    with pg.expect_download() as download:
        main.get_by_role("button", name="Export CSV", exact=True).click()
    csvfile = download.value
    with open(csvfile.path(), encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        items = list(reader)
    assert len(items) == 23 and all(
        v["type"] == "balance" and v["status"] == "used" for v in items
    )
    out["export"] = {
        "headers": reader.fieldnames,
        "row_count": len(items),
        "own_filter": all(
            v["code"].startswith("local-" + label + "-history-") for v in items
        ),
    }
    assert out["export"]["own_filter"]
    updated = success(
        app,
        "GET",
        "/api/v1/admin/redeem-codes?search=local-"
        + label
        + "-history-&sort_by=id&sort_order=desc",
        fixture["admin"]["access_token"],
    )
    assert all(
        v["notes"] == "Updated via the code manager" for v in updated["items"][:2]
    )
    out["batch_notes"] = 2
    main.get_by_role("button", name="Generate Codes", exact=True).click()
    panel = (
        pg.locator("div.relative")
        .filter(has=pg.get_by_role("heading", name="Generate Redeem Codes", exact=True))
        .last
    )
    form = panel.locator("form")
    form.locator(".select-trigger").first.click()
    pg.get_by_role("option", name="Subscription", exact=True).click()
    form.locator(".select-trigger").nth(1).click()
    option = pg.get_by_role("option").filter(
        has=pg.get_by_title(fixture["group"]["name"], exact=True)
    )
    expect(option).to_be_visible()
    badge = option.locator(".groupOptionItemBadge")
    out["group_option"] = {
        "dom": checked_shape(option.locator("div.flex.min-w-0.flex-1").first),
        "badge_weight": badge.locator("span.truncate").first.evaluate(
            "el=>getComputedStyle(el).fontWeight"
        ),
    }
    assert out["group_option"]["badge_weight"] == "600"
    out["badge_examples"] = {}
    for name, displayed in badge_examples.items():
        label_node = pg.get_by_role("listbox").get_by_title(name, exact=True)
        expect(label_node).to_have_text(displayed)
        out["badge_examples"][name] = {
            "text": label_node.inner_text(),
            "title": label_node.get_attribute("title"),
        }
    option.click()
    numbers = form.locator("input[type=number]")
    numbers.nth(0).fill("5")
    numbers.nth(1).fill("2")
    form.get_by_role("button", name="Generate", exact=True).click()
    codes = pg.locator("textarea[readonly]")
    expect(codes).to_be_visible()
    issued = codes.input_value().splitlines()
    assert len(issued) == len(set(issued)) == 2
    with pg.expect_download() as txt_download:
        pg.get_by_role("button", name="Download", exact=True).click()
    contents = Path(txt_download.value.path()).read_text().splitlines()
    assert contents == issued
    result_header = pg.get_by_role("heading", name="Generated Successfully", exact=True)
    result_header.locator("../../..").get_by_role("button").first.click()
    expect(codes).to_have_count(0)
    toggles.first.click()
    pg.get_by_role("option", name="Subscription", exact=True).click()
    search.fill(issued[0])
    expect(checks).to_have_count(1)
    button = main.get_by_role("button", name="Delete Redeem Code", exact=True)
    button.click()
    dialog = pg.get_by_role("dialog")
    expect(dialog).to_be_visible()
    out["confirm_dialog"] = {
        "text": dialog.inner_text(),
        "buttons": checked_shape(dialog.locator("button").last.locator("..")),
    }
    dialog.get_by_role("button", name="Cancel", exact=True).click()
    expect(dialog).to_have_count(0)
    expect(checks).to_have_count(1)
    button.click()
    dialog.get_by_role("button", name="Delete", exact=True).click()
    expect(dialog).to_have_count(0)
    expect(checks).to_have_count(0)

    def code_filter(value):
        return success(
            app,
            "GET",
            "/api/v1/admin/redeem-codes?search=" + value,
            fixture["admin"]["access_token"],
        )["items"]

    assert not code_filter(issued[0])
    (sibling,) = code_filter(issued[1])
    assert (
        sibling["type"] == "subscription"
        and sibling["validity_days"] == 5
        and sibling["group_id"] == fixture["group"]["id"]
        and sibling["status"] == "unused"
    )
    out["generated_subscription"] = {
        "count": 2,
        "validity_days": 5,
        "download_matches": True,
        "cancel_preserves_row": True,
        "confirmed_deletes": 1,
        "other_code_status": sibling["status"],
    }
    contracts = pg.evaluate(Path(__file__).with_name("components.js").read_text())
    assert len(contracts["badges"]) == 128 and len(contracts["selection"]) == 12
    assert contracts["selection"]["select-all-pages"]["ids"] == [1, 2, 3, 4]
    assert contracts["selection"]["retain-first-page"]["ids"] == [1, 2]
    assert contracts["selection"]["clear"]["count"] == 0
    assert "123456789🙂…" in contracts["badges"]["openai-custom"]["text"]
    assert "123456789🙂 complete" in contracts["badges"]["openai-rate-and-peak"]["text"]
    out["components"] = contracts
    return out


def run(browser, app, dist, elf, label):
    fixture = prepare(app, label)
    assets = {}
    log = []
    with page_for(browser, app, dist, elf, fixture["member"], assets, log) as (
        pg,
        origin,
    ):
        customer = exercise_customer(pg, origin, fixture)
    with page_for(browser, app, dist, elf, fixture["admin"], assets, log) as (
        pg,
        origin,
    ):
        admin = exercise_admin(pg, origin, fixture, app, label)
    return {
        "customer": customer,
        "admin": admin,
        "assets": assets,
        "request_counts": {
            str(status): sum(r[2] == status for r in log)
            for status in sorted({r[2] for r in log})
        },
    }


if __name__ == "__main__":
    dest, ref, test, old, new = map(Path, sys.argv[1:6])
    label = sys.argv[6]
    assert label.isascii() and label.isalnum() and len(label) <= 18
    results = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in [("vreference", ref, old), ("latest", test, new)]:
            results[app] = run(browser, app, dist, elf, label)
            dest.write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n")
        browser.close()
    for area in ("customer", "admin"):
        assert results["latest"][area] == results["vreference"][area], area
