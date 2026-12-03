"""Compare the real /usage page and additional component inputs in a local Chromium session."""

import json
import sys
from datetime import datetime
from pathlib import Path

from chart_ledger import APPS, identity, inspect
from playwright.sync_api import expect, sync_playwright

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "redeem-lab"))
from browser import page_for


def ready(canvas):
    expect(canvas).to_be_visible(timeout=18000)
    canvas.evaluate(
        "async c => {const {C} = await import('/assets/vendor-chart-Epv1-fSD.js'); for(let i=0;i<100&&!C.getChart(c)?.data.datasets[0]?.data.length;i++) await new Promise(r=>setTimeout(r,30)); if(!C.getChart(c)?.data.datasets[0]?.data.length) throw Error('No chart data');}"
    )
    return canvas.evaluate("c => chartProbe.capture(c)")


def mounted(pg, kind, props):
    pg.evaluate("([kind,props])=>chartProbe.mount(kind,props)", [kind, props])
    return pg.locator("#chart-fixture")


def update(pg, **props):
    pg.evaluate("p=>chartProbe.update(p)", props)


def run(browser, app, dist, elf):
    assets, states = {}, {}
    identity_data = identity(app, "member")
    source = inspect(app)
    with page_for(browser, app, dist, elf, identity_data, assets, []) as (pg, origin):
        pg.set_default_timeout(16000)
        pg.goto(origin + "/usage")
        alpha = pg.locator('td[title="/v1/alpha"]').first
        expect(alpha).to_be_visible()
        pg.evaluate((HERE / "chart_probe.js").read_text())
        card = alpha.locator(
            "xpath=ancestor::div[contains(concat(' ',normalize-space(@class),' '),' card ')][1]"
        )
        pie = card.locator("canvas")
        line = (
            pg.locator("div.card")
            .filter(has=pg.get_by_role("heading", name="Token Usage Trend", exact=True))
            .locator("canvas")
        )
        states["route-tokens"] = ready(pie)
        states["route-line"] = ready(line)
        assert states["route-tokens"]["labels"] == ["/v1/alpha", "/v1/beta"]
        assert states["route-tokens"]["values"] == [[275, 55]]
        line_data = states["route-line"]
        assert [v[0] for v in line_data["values"][:4]] == [180, 30, 20, 100]
        assert abs(line_data["values"][4][0] - 100 / 3) < 1e-10
        assert line_data["footers"] == [
            [
                "Excluding zero-output requests: User billed $5.00 | Standard cost $10.00",
                "Including zero-output requests: User billed $11.00 | Standard cost $22.00",
            ]
        ]
        assert line_data["ticks"] == ["999", "1.00K", "1.00M", "1.00B"] and line_data[
            "noFooter"
        ] == ["", ""]
        states["member-cells"] = card.locator("tbody tr").evaluate_all(
            "(rows)=>rows.map(row=>[...row.cells].map(c=>c.innerText.trim()))"
        )
        assert all(len(row) == 5 for row in states["member-cells"])
        card.get_by_role("button").last.click()
        expect(card.locator("tbody tr").first).to_contain_text("/v1/beta")
        states["route-billed"] = ready(pie)
        assert states["route-billed"]["labels"] == ["/v1/beta", "/v1/alpha"]
        lines = states["route-billed"]["labelsOnHover"][0]
        assert lines == [
            [
                "/v1/beta - Excluding zero-output requests: $3.00 (60.0%)",
                "Including zero-output requests: $3.00 (27.3%)",
            ],
            [
                "/v1/alpha - Excluding zero-output requests: $2.00 (40.0%)",
                "Including zero-output requests: $8.00 (72.7%)",
            ],
        ]
        # Dispatch a real pointer move and inspect the tooltip assembled by Chart.js.
        pie.scroll_into_view_if_needed()
        pie.evaluate("""async canvas => {
          const arc=chartProbe.chart(canvas).getDatasetMeta(0).data[0]
          const keys=['startAngle','endAngle','innerRadius','outerRadius','x','y']
          for(let i=0; i<240; i++) {
            const target=arc.getProps(keys,true)
            if(keys.every(k=>Math.abs(target[k]-arc[k])<0.0001)) return
            await new Promise(requestAnimationFrame)
          }
          throw Error('Arc geometry is still moving')
        }""")
        pg.mouse.move(0, 0)
        point = pie.evaluate("c => chartProbe.position(c,'/v1/alpha')")
        pie.hover(position={"x": point[0], "y": point[1]})
        pg.wait_for_function(
            "() => [...document.querySelectorAll('canvas')].some(c=>chartProbe.chart(c)?.tooltip?.dataPoints?.some(p=>p.label==='/v1/alpha'))"
        )
        states["pointer-tooltip"] = pie.evaluate(
            "c=>chartProbe.chart(c).tooltip.body.map(x=>x.lines)"
        )
        assert states["pointer-tooltip"] == [lines[1]]

        states["numeric-boundaries"] = pg.evaluate("chartProbe.numbers()")
        assert states["numeric-boundaries"] == {
            "inclusive": [False] * 7 + [True] * 4,
            "changedBase": [True] * 3,
            "tokens": ["0", "0", "0", "0", "-1", "999", "1.0K", "1.0M"],
            "multiplier": ["0.00", "0.000010", "0.035", "0.30", "1.00", "4.5679"],
        }
        pg.emulate_media(color_scheme="dark")
        states["initial-theme-policy"] = pg.evaluate("""async () => {
          const states = [];
          for (const [i,saved] of [null,'invalid','light','dark'].entries()) {
            if(saved===null) localStorage.removeItem('theme'); else localStorage.setItem('theme',saved);
            const {u:useTheme} = await import('/assets/useTheme-1yewvvvG.js?case='+i);
            const first=useTheme();states.push([first.theme.value,localStorage.getItem('theme')]);
            localStorage.setItem('theme','unrecognized');states.at(-1).push(useTheme().theme.value);
          }
          chartProbe.theme.setTheme('light');
          return states
        }""")
        assert states["initial-theme-policy"] == [
            ["dark", None, "dark"],
            ["dark", "invalid", "dark"],
            ["light", "light", "light"],
            ["dark", "dark", "dark"],
        ]
        states["theme-initial"] = pg.evaluate(
            "[chartProbe.theme.theme.value,document.documentElement.classList.contains('dark')]"
        )
        pg.evaluate("chartProbe.theme.toggleTheme()")
        pg.wait_for_function("localStorage.getItem('theme')==='dark'")
        states["theme-dark"] = ready(line)
        assert (
            states["theme-dark"]["textColor"] == "#e5e7eb"
            and states["theme-dark"]["gridColor"] == "#374151"
        )
        pg.evaluate("chartProbe.theme.setTheme('light')")
        assert ready(line)["textColor"] == "#374151"

        base = source["trend"][0]
        cases = []
        for label, std, billed in [
            ("equal", 10, 5),
            ("zero", 0, 0),
            ("standard-only", 12, None),
            ("billed-only", None, 7),
            ("missing", None, None),
        ]:
            row = {**base, "date": label}
            row.pop("cost_including_zero_output")
            row.pop("actual_cost_including_zero_output")
            if std is not None:
                row["cost_including_zero_output"] = std
            if billed is not None:
                row["actual_cost_including_zero_output"] = billed
            cases.append(row)
        host = mounted(pg, "trend", {"trendData": cases})
        states["trend-default"] = ready(host.locator("canvas"))
        assert [len(x) for x in states["trend-default"]["footers"]] == [2, 2, 2, 2, 1]
        update(pg, showActualCost=False)
        states["trend-hidden"] = ready(host.locator("canvas"))
        assert [len(x) for x in states["trend-hidden"]["footers"]] == [2, 2, 2, 1, 1]
        assert all(
            "User billed" not in v
            for row in states["trend-hidden"]["footers"]
            for v in row
        )
        update(pg, trendData=[])
        states["trend-empty"] = host.inner_text()
        update(pg, loading=True)
        states["trend-loading"] = [
            host.locator("canvas").count(),
            host.locator(".animate-spin, .loading-spinner").count(),
            host.inner_text(),
        ]
        assert (
            states["trend-loading"][0] == 0
            and states["trend-empty"] != host.inner_text()
        )

        rows = source["endpoints"]
        extra = {
            "endpoint": "/local/missing",
            "requests": 1,
            "total_tokens": 0,
            "cost": 0,
            "actual_cost": 1,
            "account_cost": 0.5,
        }
        host = mounted(
            pg,
            "endpoint",
            {
                "endpointStats": rows,
                "upstreamEndpointStats": [{**extra, "endpoint": "/local/up"}],
                "endpointPathStats": [extra],
                "showSourceToggle": True,
                "showMetricToggle": True,
                "startDate": base["date"],
                "endDate": base["date"],
                "filters": {"model": "chart-model"},
            },
        )
        states["account-columns"] = host.locator("tbody tr").first.evaluate(
            "r=>[...r.cells].map(c=>c.innerText.trim())"
        )
        assert (
            len(states["account-columns"]) == 7
            and states["account-columns"][4] == states["account-columns"][5]
        )
        host.get_by_role("button").nth(1).click()
        assert ready(host.locator("canvas"))["labels"] == ["/local/up"]
        host.get_by_role("button").nth(2).click()
        host.get_by_role("button").last.click()
        states["missing-cost"] = ready(host.locator("canvas"))
        assert states["missing-cost"]["labelsOnHover"] == [
            ["/local/missing: $1.00 (100.0%)"]
        ]
        member_calls = []
        pg.on(
            "response",
            lambda r: (
                member_calls.append(r.status)
                if "/admin/dashboard/user-breakdown?" in r.url
                else None
            ),
        )
        host.locator("tbody tr").first.click()
        expect(host.locator("tbody > tr").last).to_contain_text(
            "No data", ignore_case=True
        )
        states["member-breakdown"] = [
            member_calls,
            host.locator("td[colspan]").get_attribute("colspan"),
        ]
        assert member_calls == [403]
        host.locator("tbody tr").first.click()
        expect(host.locator("td[colspan]")).to_have_count(0)
        update(pg, showAccountCost=False, enableBreakdown=False)
        host.locator("tbody tr").first.click()
        assert host.locator("td[colspan]").count() == 0

        host = mounted(
            pg,
            "endpoint",
            {
                "endpointStats": [
                    {
                        **extra,
                        "endpoint": "first",
                        "actual_cost": 2,
                        "actual_cost_including_zero_output": 8,
                    },
                    {**extra, "endpoint": "omitted", "actual_cost": 3},
                    {
                        **extra,
                        "endpoint": "null",
                        "actual_cost": 10,
                        "actual_cost_including_zero_output": None,
                    },
                ],
                "metric": "actual_cost",
            },
        )
        percentages = ready(host.locator("canvas"))["labelsOnHover"][0]
        assert percentages == [
            "null: $10.00 (66.7%)",
            "omitted: $3.00 (20.0%)",
            [
                "first - Excluding zero-output requests: $2.00 (13.3%)",
                "Including zero-output requests: $8.00 (72.7%)",
            ],
        ]
        states["mixed-denominators"] = percentages
        update(pg, endpointStats=[])
        states["endpoint-empty"] = host.inner_text()
        update(pg, loading=True)
        states["endpoint-loading"] = host.inner_text()
        assert states["endpoint-empty"] != states["endpoint-loading"]
        host = mounted(pg, "locale", {})
        host.locator("button").first.click()
        expect(host.locator("button")).to_have_count(3)
        states["locale-options"] = host.locator("button").all_inner_texts()
        pg.locator("body").click(position={"x": 2, "y": 2}, force=True)
        expect(host.locator("button")).to_have_count(1)
        host.locator("button").first.click()
        host.locator("button").filter(has_text="English").click()
        expect(host.locator("button")).to_have_count(1)
        host.locator("button").first.click()
        with pg.expect_navigation(wait_until="domcontentloaded"):
            host.locator("button").filter(has_text="中文").click()
        expect(pg.locator('td[title="/v1/alpha"]').first).to_be_visible()
        assert pg.evaluate("document.documentElement.lang") == "zh"
        pg.evaluate((HERE / "chart_probe.js").read_text())
        states["locale-persisted"] = pg.evaluate(
            "localStorage.getItem('sub2api_locale')"
        )
        states["localized-footer"] = pg.evaluate(
            "() => [...document.querySelectorAll('canvas')].map(c => chartProbe.chart(c)).filter(c=>c?.config.type==='line').map(c=>chartProbe.capture(c.canvas).footers)"
        )
        assert states["localized-footer"] == [
            [
                [
                    "不含 0 输出请求: 用户扣费 $5.00 | 标准计费 $10.00",
                    "含 0 输出请求: 用户扣费 $11.00 | 标准计费 $22.00",
                ]
            ]
        ]
        pg.set_viewport_size({"width": 390, "height": 844})
        pg.reload()
        expect(pg.locator('td[title="/v1/alpha"]').first).to_be_visible()
        pg.wait_for_function("innerWidth===390")
        mobile = pg.locator('td[title="/v1/alpha"]').first.locator(
            "xpath=ancestor::div[contains(concat(' ',normalize-space(@class),' '),' card ')][1]"
        )
        pg.evaluate(
            "() => new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))"
        )
        states["mobile-endpoint"] = mobile.evaluate("""card => {
          const box = card.getBoundingClientRect(), canvas=card.querySelector('canvas').getBoundingClientRect()
          return {viewport:innerWidth,cardWidth:Math.round(box.width),canvasWidth:Math.round(canvas.width),
            canvasFits: canvas.left>=box.left && canvas.right<=box.right,
            rows:card.querySelectorAll('tbody tr').length}
        }""")
        assert (
            states["mobile-endpoint"]["canvasFits"]
            and states["mobile-endpoint"]["rows"] == 2
        ), states["mobile-endpoint"]
    # Exercise a successful drill-down through the actual administrator page as well.
    with page_for(browser, app, dist, elf, identity(app, "admin"), assets, []) as (
        pg,
        origin,
    ):
        pg.clock.set_fixed_time(
            datetime.fromisoformat(base["date"] + "T12:00:00+00:00")
        )
        pg.goto(origin + "/admin/usage")
        toggle = pg.get_by_test_id("usage-chart-toggle")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        toggle.click()
        expect(toggle).to_have_attribute("aria-expanded", "true")
        row = pg.locator('td[title="/v1/alpha"]').first
        expect(row).to_be_visible(timeout=18000)
        table = row.locator("xpath=ancestor::table[1]")
        with pg.expect_response(
            lambda r: "/admin/dashboard/user-breakdown?" in r.url
        ) as response:
            row.click()
        assert response.value.status == 200
        detail = table.locator("td[colspan]").first
        expect(detail).to_contain_text("chart-member@example.test")
        assert "chart-peer@example.test" not in detail.inner_text()
        from urllib.parse import parse_qs, urlsplit

        params = parse_qs(urlsplit(response.value.url).query)
        assert params["endpoint"] == ["/v1/alpha"] and params["endpoint_type"] == [
            "inbound"
        ]
        states["admin-breakdown"] = {
            "status": response.value.status,
            "params": params,
            "colspan": detail.get_attribute("colspan"),
            "rows": detail.locator("tbody tr").all_inner_texts(),
        }
        row.click()
        expect(detail).to_have_count(0)
    return {"states": states, "assets": assets}


if __name__ == "__main__":
    out, original, forced, deployed, rebuilt = map(Path, sys.argv[1:6])
    result = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        for app, dist, elf in zip(APPS, (original, forced), (deployed, rebuilt)):
            result[app] = run(browser, app, dist, elf)
            out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
        browser.close()
    assert result[APPS[0]]["states"] == result[APPS[1]]["states"]
