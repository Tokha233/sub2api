"""Drive ordinary plan administration and read the rendered Chart.js datasets in both ELFs."""

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "redeem-lab"))
from browser import page_for, checked_shape
from checkout_fixture import api, success
import guest_client as guest
from playwright.sync_api import expect, sync_playwright

MANAGE = "/api/v1/admin/payment"
CUSTOMER = "/api/v1/payment/checkout-info"
CHART = """async canvas => {
  const {C} = await import('/assets/vendor-chart-Epv1-fSD.js');
  const chart = C.getChart(canvas);
  return {labels: [...chart.data.labels], datasets: chart.data.datasets.map(d => ({
    label:d.label, data:[...d.data], axis:d.yAxisID || 'y', fill:d.fill,
    color:d.borderColor, tension:d.tension, pointRadius:d.pointRadius
  })), legend:chart.options.plugins.legend.position, axes:Object.fromEntries(
    ['y','y1'].map(k => [k,[chart.options.scales[k].type,chart.options.scales[k].position,chart.options.scales[k].title.text]]))
  };
}"""


def login(app, email):
    return success(
        app,
        "POST",
        "/api/v1/auth/login",
        data=dict(email=email, password=(guest.GUEST / "synthetic-pass").read_text()),
    )


def get_chart(pg, period, stats):
    canvas = pg.locator("main canvas")
    expect(canvas).to_be_visible()
    pg.wait_for_function(
        """n => document.querySelector('main canvas') &&
      window.__planChart?.getChart(document.querySelector('main canvas'))?.data.labels.length === n""",
        arg=period,
    )
    chart = canvas.evaluate(CHART)
    days = stats["daily_series"]
    assert chart["labels"] == [d["date"] for d in days]
    currencies = sorted({code for d in days for code in d["amount"]})
    assert len(chart["datasets"]) == len(currencies) + 1
    for cur, data in zip(currencies, chart["datasets"]):
        assert data["label"].startswith(cur + " ") and data["data"] == [
            d["amount"].get(cur, 0) for d in days
        ]
    count = chart["datasets"][-1]
    assert count["axis"] == "y1" and count["data"] == [d["count"] for d in days]
    return dict(chart=chart, cards=pg.locator("main .card").all_inner_texts())


def dashboard(pg, origin, app, token):
    pg.goto(origin + "/admin/orders/dashboard")
    pg.evaluate(
        """async () => {window.__planChart=(await import('/assets/vendor-chart-Epv1-fSD.js')).C}"""
    )
    observations = {}
    for period in (30, 7, 90):
        if period != 30:
            pg.locator("main").get_by_role(
                "button", name=re.compile("^" + str(period) + r"\D")
            ).click()
        expected = success(app, "GET", MANAGE + "/dashboard?days=" + str(period), token)
        observations[str(period)] = get_chart(pg, period, expected)
    with pg.expect_response(lambda r: "/admin/payment/dashboard?days=90" in r.url):
        pg.locator("main button[title]").first.click()
    assert observations["90"] == get_chart(pg, 90, expected)
    spinner = pg.evaluate(Path(__file__).with_name("spinner.js").read_text())
    assert len(spinner) == 17 and all(
        r["role"] == "status"
        and r["accessibleName"] == r["text"]
        and r["duration"] == "0.75s"
        and r["animation"] == "spin-ad54ea09"
        for r in spinner
    )
    observations["spinner"] = spinner
    return observations


def select_option(pg, form, idx, text):
    form.locator("button.select-trigger").nth(idx).click()
    pg.get_by_role("option").filter(has_text=re.compile(text, re.I)).click()


def plans(pg, origin, customer, app, admin, user, label):
    name = "Period pass " + label
    result = {}
    pg.goto(origin + "/admin/orders/plans")
    pg.locator("main button.btn-primary").first.click()
    form = pg.locator("#plan-form")
    form.locator("input[type=text]").first.fill(name)
    select_option(pg, form, 0, "settlement-period")
    form.locator("textarea").first.fill("Two-region test plan")
    numbers = form.locator("input[type=number]")
    for i, value in enumerate(["12.34", "19.95", "2", "4"]):
        numbers.nth(i).fill(value)
    select_option(pg, form, 1, "week")
    form.locator("input.uppercase").fill("usd")
    form.locator("textarea").nth(1).fill("  First feature\n\nSecond feature  ")
    preview = form.locator("p.text-primary-600")
    result["price_preview"] = preview.inner_text()
    assert "86.38" in result["price_preview"] and "88.54" in result["price_preview"]
    result["dialog_shape"] = checked_shape(form)

    def save(method):
        with pg.expect_response(
            lambda resp: MANAGE + "/plans" in resp.url and resp.request.method == method
        ) as info:
            pg.locator('button[form="plan-form"]').click()
        assert info.value.ok, info.value.status
        expect(form).to_have_count(0)
        return info.value.request.post_data_json

    result["create_payload"] = save("POST")
    row = pg.locator("main tr").filter(has_text=name)
    expect(row).to_contain_text("12.34")
    result["initial_admin_row"] = row.inner_text()

    def item():
        data = success(app, "GET", CUSTOMER, user)
        found = [p for p in data["plans"] if p["name"] == name]
        return (
            {k: v for k, v in found[0].items() if k not in ("id", "group_id")}
            if found
            else None
        )

    def card():
        customer.goto(origin + "/purchase?tab=subscription")
        title = customer.get_by_role("heading", name=name, exact=True)
        expect(title).to_be_visible()
        parent = title.locator('xpath=ancestor::div[contains(@class,"rounded-2xl")][1]')
        return parent.inner_text()

    result["published"] = item()
    result["customer_card"] = card()
    assert result["published"]["features"] == ["First feature", "Second feature"]
    assert (
        result["published"]["currency"] == "USD"
        and "Second feature" in result["customer_card"]
    )
    row.get_by_role("button", name=re.compile("edit", re.I)).click()
    expect(form.locator("textarea").nth(1)).to_have_value(
        "First feature\nSecond feature"
    )
    numbers.nth(0).fill("17.89")
    numbers.nth(1).fill("0")
    numbers.nth(2).fill("3")
    form.locator("input.uppercase").fill("eur")
    select_option(pg, form, 1, "month")
    form.locator("textarea").nth(1).fill("Revised feature")
    result["edit_payload"] = save("PUT")
    expect(row).to_contain_text("17.89")
    result["edited"] = item()
    result["edited_card"] = card()
    assert (
        result["edited"]["currency"] == "EUR"
        and result["edited"]["validity_unit"] == "months"
    )
    assert result["edited"]["validity_days"] == 3 and result["edited"]["features"] == [
        "Revised feature"
    ]
    assert (
        "17.89" in result["edited_card"] and "Revised feature" in result["edited_card"]
    )
    toggle = row.locator("button[type=button]").first
    for visible in (False, True):
        with pg.expect_response(
            lambda r: MANAGE + "/plans/" in r.url and r.request.method == "PUT"
        ) as info:
            toggle.click()
        assert info.value.ok
        assert bool(item()) == visible
        customer.goto(origin + "/purchase?tab=subscription")
        expect(
            customer.get_by_role("heading", name="Two fixture weeks period", exact=True)
        ).to_be_visible()
        expect(customer.get_by_role("heading", name=name, exact=True)).to_have_count(
            int(visible)
        )
    row.get_by_role("button", name=re.compile("delete", re.I)).click()
    dialog = pg.get_by_role("dialog")
    dialog.get_by_role("button", name=re.compile("cancel", re.I)).click()
    assert item() == result["edited"]
    row.get_by_role("button", name=re.compile("delete", re.I)).click()
    with pg.expect_response(
        lambda r: MANAGE + "/plans/" in r.url and r.request.method == "DELETE"
    ) as info:
        dialog.get_by_role("button", name=re.compile("delete", re.I)).click()
    assert info.value.ok
    expect(row).to_have_count(0)
    result["after_delete"] = item()
    assert result["after_delete"] is None
    return result


def run(browser, app, dist, elf, label):
    operator = login(app, "operator@example.test")
    customer = login(app, "cashier-period@example.test")
    assets = {}
    user = customer["access_token"]
    admin = operator["access_token"]
    permissions = {}
    for method, path, data in [
        ("GET", "/dashboard", None),
        ("GET", "/plans", None),
        ("POST", "/plans", {}),
    ]:
        for role, token, code in [("guest", "", 401), ("customer", user, 403)]:
            response = api(app, method, MANAGE + path, token, data)
            assert response[0] == code, (method, path, role, response[0])
            permissions[role + " " + method + " " + path] = code
    with (
        page_for(browser, app, dist, elf, operator, assets, []) as (pg, origin),
        page_for(browser, app, dist, elf, customer, assets, []) as (cp, _),
    ):
        charts = dashboard(pg, origin, app, admin)
        plan = plans(pg, origin, cp, app, admin, user, label)
    return dict(
        dashboard=charts, plan=plan, permission_statuses=permissions, assets=assets
    )


if __name__ == "__main__":
    dest, ref, test, old, new = map(Path, sys.argv[1:6])
    label = sys.argv[6]
    assert label.isalnum() and len(label) < 20
    results = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in [("vreference", ref, old), ("latest", test, new)]:
            results[app] = run(browser, app, dist, elf, label)
            dest.write_text(json.dumps(results, indent=2) + "\n")
        browser.close()
    for k in ["dashboard", "plan", "permission_statuses"]:
        assert results["latest"][k] == results["vreference"][k], k
