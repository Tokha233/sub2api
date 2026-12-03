"""Measure model distribution, expanded users and spending rankings in the deployed Vue runtime."""

import json
import sys
from datetime import datetime
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from model_ledger import APPS, identity
from playwright.sync_api import expect, sync_playwright

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "usage-charts-lab"))
from browser_charts import page_for, ready


def snapshot(card):
    return {
        "header": card.locator("thead th").all_inner_texts(),
        "rows": card.locator("tbody > tr").evaluate_all(
            "rows => rows.map(row=>Array.from(row.cells,c=>c.innerText.trim()))"
        ),
        "chart": ready(card.locator("canvas")),
    }


def model_card(pg):
    return pg.get_by_role("heading", name="Model Distribution", exact=True).locator(
        "xpath=ancestor::div[contains(concat(' ',normalize-space(@class),' '),' card ')][1]"
    )


def prepare_page(pg, route, date):
    pg.clock.set_fixed_time(datetime.fromisoformat(date + "T12:00:00+00:00"))
    pg.goto(route)
    pg.evaluate((HERE.parent / "usage-charts-lab/chart_probe.js").read_text())


def expand(pg, card, name):
    row = card.locator("td[title]").filter(has_text=name).first
    with pg.expect_response(
        lambda r: "/admin/dashboard/user-breakdown?" in r.url
    ) as response:
        row.click()
    assert response.value.status == 200
    detail = card.locator("td[colspan]")
    expect(detail.locator("tbody tr").first).to_be_visible()
    data = {
        "span": detail.get_attribute("colspan"),
        "params": parse_qs(urlsplit(response.value.url).query),
        "rows": detail.locator("tbody tr").evaluate_all(
            "rows=>rows.map(r=>Array.from(r.cells,c=>c.innerText.trim()))"
        ),
    }
    row.click()
    expect(detail).to_have_count(0)
    return data


def mount(pg, props, detail=False):
    pg.evaluate(
        (HERE / "mount_ranking.js").read_text(), {"props": props, "detail": detail}
    )
    return pg.locator("#model-example")


def update(pg, **values):
    pg.evaluate("props=>modelExample.update(props)", values)


def run(browser, app, dist, elf, data):
    states, assets = {}, {}
    date = data["ranking-all-1"]["data"]["end_date"]
    with page_for(browser, app, dist, elf, identity(app, "member"), assets, []) as (
        pg,
        origin,
    ):
        prepare_page(pg, origin + "/usage", date)
        card = model_card(pg)
        expect(card.locator("tbody tr")).to_have_count(3)
        states["member-tokens"] = snapshot(card)
        assert "Account cost" not in states["member-tokens"]["header"]
        assert card.get_by_role("button", name="Upstream", exact=True).count() == 0
        member_rows = data["member-models-member"]["data"]["models"]
        assert states["member-tokens"]["chart"]["labels"] == [
            r["model"] for r in sorted(member_rows, key=lambda r: -r["total_tokens"])
        ]
        card.get_by_role("button", name="By Actual Cost", exact=True).click()
        expect(card.locator("tbody tr").first).to_contain_text("alpha")
        states["member-cost"] = snapshot(card)
        assert states["member-cost"]["chart"]["labelsOnHover"][0][0] == [
            "alpha - Excluding zero-output requests: $3.00 (50.0%)",
            "Including zero-output requests: $8.00 (72.7%)",
        ]
        card.locator('td[title="alpha"]').click()
        assert card.locator("td[colspan]").count() == 0
    with page_for(browser, app, dist, elf, identity(app, "admin"), assets, []) as (
        pg,
        origin,
    ):
        prepare_page(pg, origin + "/admin/usage", date)
        pg.get_by_test_id("usage-chart-toggle").click()
        card = model_card(pg)
        expect(card.locator('td[title="alpha"]')).to_be_visible(timeout=15000)
        for source, button, model in [
            ("requested", "Requested", "alpha"),
            ("upstream", "Upstream", "red"),
            ("mapping", "Mapping", "alpha -> red"),
        ]:
            card.get_by_role("button", name=button, exact=True).click()
            expect(
                card.locator("td[title]").filter(has_text=model).first
            ).to_be_visible()
            card.get_by_role("button", name="By Actual Cost", exact=True).click()
            states[source + "-models"] = snapshot(card)
            checked = data[source + "-all"]["data"]["models"]
            assert sorted(states[source + "-models"]["chart"]["labels"]) == sorted(
                r["model"] for r in checked
            )
            details = expand(pg, card, model)
            assert (
                details["params"]["model_source"] == [source]
                and details["params"]["model"] == [model]
                and details["span"] == "6"
            )
            assert sorted(row[0] for row in details["rows"]) == sorted(
                r["email"] for r in data[source + "-all-" + model]["data"]["users"]
            )
            states[source + "-details"] = details
        # Render the ranking component with the API's actual top-one response.
        top = data["ranking-all-1"]["data"]
        props = {
            "modelStats": checked,
            "enableRankingView": True,
            "rankingItems": top["ranking"],
            "rankingTotalActualCost": top["total_actual_cost"],
            "rankingTotalActualCostIncludingZeroOutput": top[
                "total_actual_cost_including_zero_output"
            ],
            "rankingTotalRequests": top["total_requests"],
            "rankingTotalTokens": top["total_tokens"],
        }
        host = mount(pg, props)
        host.get_by_role("button", name="User Spending Ranking", exact=True).click()
        ranked = snapshot(host)
        states["ranking-top-one"] = ranked
        assert ranked["chart"]["values"] == [[7, 6]] and ranked["chart"]["labels"] == [
            "#1 chart-peer@example.test",
            "Others",
        ]
        assert ranked["chart"]["labelsOnHover"][0] == [
            [
                "#1 chart-peer@example.test - Excluding zero-output requests: $7.00 (53.8%)",
                "Including zero-output requests: $9.00 (37.5%)",
            ],
            [
                "Others - Excluding zero-output requests: $6.00 (46.2%)",
                "Including zero-output requests: $15.00 (62.5%)",
            ],
        ]
        rows = host.locator("tbody tr")
        rows.nth(1).click()
        assert pg.evaluate("modelExample.clicks.length") == 0
        rows.first.click()
        states["rank-click"] = pg.evaluate("modelExample.clicks")
        assert states["rank-click"] == top["ranking"]
        update(pg, rankingTotalActualCostIncludingZeroOutput=None)
        states["missing-inclusive-total"] = snapshot(host)
        assert (
            states["missing-inclusive-total"]["chart"]["labelsOnHover"][0][1]
            == "Others: $6.00 (46.2%)"
        )
        # Only the inclusive charge can contribute to Others, even with no residual requests.
        update(
            pg,
            rankingTotalActualCost=7,
            rankingTotalActualCostIncludingZeroOutput=10,
            rankingTotalRequests=3,
            rankingTotalTokens=77,
        )
        states["inclusive-only-other"] = snapshot(host)
        assert states["inclusive-only-other"]["chart"]["values"] == [[7, 0]]
        assert states["inclusive-only-other"]["chart"]["labelsOnHover"][0][1][
            -1
        ].endswith("$1.00 (10.0%)")
        for value, n in [(0.000001, 1), (0.0000011, 2)]:
            update(
                pg,
                rankingItems=[
                    {
                        "user_id": 9,
                        "username": " ",
                        "email": "",
                        "actual_cost": 0,
                        "actual_cost_including_zero_output": 0,
                        "requests": 0,
                        "tokens": 0,
                    }
                ],
                rankingTotalActualCost=0,
                rankingTotalActualCostIncludingZeroOutput=value,
                rankingTotalRequests=0,
                rankingTotalTokens=0,
            )
            expect(host.locator("tbody tr")).to_have_count(n)
            states["threshold-" + str(value)] = snapshot(host)
        update(
            pg,
            rankingItems=[
                {
                    "user_id": 7,
                    "email": "fallback@example.test",
                    "username": "  Alice  ",
                    "requests": 1,
                    "tokens": 1,
                    "actual_cost": 2,
                }
            ],
        )
        states["username-label"] = snapshot(host)["chart"]["labels"]
        assert states["username-label"] == ["#1 Alice"]
        for name, values in [
            ("loading", {"rankingLoading": True}),
            ("error", {"rankingLoading": False, "rankingError": True}),
            ("empty", {"rankingError": False, "rankingItems": []}),
        ]:
            update(pg, **values)
            states["rank-" + name] = host.inner_text()
        assert len({states["rank-" + k] for k in ("loading", "error", "empty")}) == 3
        # Check missing/null inclusive fields, including the model chart's denominator fallback.
        basis = {
            "model": "one",
            "requests": 1,
            "total_tokens": 10,
            "cost": 1,
            "actual_cost": 2,
            "actual_cost_including_zero_output": 8,
        }
        modelrows = [
            basis,
            {
                **basis,
                "model": "two",
                "actual_cost": 3,
                "actual_cost_including_zero_output": None,
            },
            {
                "model": "three",
                "requests": 1,
                "total_tokens": 4,
                "cost": 1,
                "actual_cost": 5,
            },
        ]
        host = mount(
            pg,
            {
                "modelStats": modelrows,
                "metric": "actual_cost",
                "enableBreakdown": False,
            },
        )
        states["model-partial"] = snapshot(host)
        assert states["model-partial"]["chart"]["labelsOnHover"][0][-1] == [
            "one - Excluding zero-output requests: $2.00 (20.0%)",
            "Including zero-output requests: $8.00 (50.0%)",
        ]
        detailrows = data["requested-all-alpha"]["data"]["users"]
        for actual, account, count in [
            (True, True, 6),
            (False, True, 5),
            (True, False, 5),
            (False, False, 4),
        ]:
            host = mount(
                pg,
                {
                    "items": detailrows,
                    "showActualCost": actual,
                    "showAccountCost": account,
                },
                True,
            )
            cells = host.locator("tbody tr").first.locator("td").all_inner_texts()
            assert len(cells) == count and "Including zero-output requests" in cells[-1]
            states[f"detail-{actual}-{account}"] = cells
        update(
            pg,
            items=[
                {
                    **detailrows[0],
                    "email": "",
                    "cost": None,
                    "actual_cost_including_zero_output": None,
                    "cost_including_zero_output": 0,
                }
            ],
        )
        states["detail-fallback"] = (
            host.locator("tbody tr").first.locator("td").all_inner_texts()
        )
        assert states["detail-fallback"][0].startswith("User #") and states[
            "detail-fallback"
        ][-1].endswith("$0.0000")
        update(pg, items=[])
        states["detail-empty"] = host.inner_text()
        update(pg, loading=True)
        states["detail-loading"] = host.inner_text()
        assert states["detail-empty"] != states["detail-loading"]
        pg.evaluate("modelExample.unmount()")
        pg.goto(origin + "/admin/dashboard")
        card = model_card(pg)
        expect(card.locator('td[title="alpha"]')).to_be_visible(timeout=16000)
        pg.evaluate((HERE.parent / "usage-charts-lab/chart_probe.js").read_text())
        states["dashboard"] = snapshot(card)
        assert (
            "User billed" not in states["dashboard"]["header"]
            and "Account cost" in states["dashboard"]["header"]
        )
        assert (
            card.get_by_role("button", name="User Spending Ranking", exact=True).count()
            == 0
        )
        states["dashboard-detail"] = expand(pg, card, "alpha")
        assert (
            states["dashboard-detail"]["span"] == "5"
            and len(states["dashboard-detail"]["rows"][0]) == 5
        )
    return {"states": states, "assets": assets}


if __name__ == "__main__":
    outfile, ledger, original, restored, orig_elf, restored_elf = map(
        Path, sys.argv[1:7]
    )
    data = json.loads(ledger.read_text())
    result = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in zip(APPS, (original, restored), (orig_elf, restored_elf)):
            result[app] = run(browser, app, dist, elf, data[app])
            outfile.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
        browser.close()
    assert result["vreference"]["states"] == result["latest"]["states"]
