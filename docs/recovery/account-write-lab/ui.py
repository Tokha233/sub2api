"""Exercise duplicate preview, cancel, and confirmation in the two real frontends."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "redeem-lab"))
from browser import expect, g, page_for, success, sync_playwright
from checkout_fixture import acknowledge_local_fixture

BASE = "/api/v1/admin/accounts"
NAME = "write-ui-owned"
IDENT = 881001
URL = "https://example.invalid/accounting"
KEY = "INERT-UI-ACCOUNT-FIXTURE"


def submit_preview(page, native):
    page.get_by_role("button", name="Create Account", exact=True).first.click()
    if native:
        form = page.locator("#create-account-form")
        form.get_by_text("API Key", exact=True).first.click()
        form.locator("[data-tour=account-form-name]").fill(NAME)
        form.locator("input[placeholder*='anthropic.com']").first.fill(URL)
        form.locator("input[type=password]").first.fill(KEY)
        page.locator("button[form=create-account-form]").click()
    else:
        page.get_by_text("API Key", exact=True).last.click()
        page.get_by_test_id("account-name").fill(NAME)
        page.get_by_test_id("next-basic").click()
        page.get_by_test_id("api-base-url").fill(URL)
        page.get_by_test_id("api-key").fill(KEY)
        page.get_by_test_id("next-credentials").click()
        if page.get_by_test_id("next-template").is_visible():
            page.get_by_test_id("next-template").click()
        page.get_by_test_id("create-account").click()


def exercise(browser, app, dist, elf, native):
    acknowledge_local_fixture(app)
    assert g.sql(app, f"SELECT count(*) FROM accounts WHERE id={IDENT} AND name<>'{NAME}'") == "0"
    g.sql(app, f"""INSERT INTO accounts(id,name,platform,type,credentials,notes)
        VALUES({IDENT},'{NAME}','anthropic','apikey','{{"base_url":"{URL}"}}','before')
        ON CONFLICT(id) DO UPDATE SET credentials=excluded.credentials,notes=excluded.notes""")
    def observed():
        return json.loads(g.sql(app, f"""SELECT jsonb_agg(jsonb_build_array(id,notes,credentials ? 'api_key') ORDER BY id)
                             FROM accounts WHERE name='{NAME}'"""))
    identity = success(app, "POST", "/api/v1/auth/login", data={
        "email":"operator@example.test", "password":(g.GUEST/"synthetic-pass").read_text()})
    assets, posts, states = {}, [], []
    for confirm in (False, True):
        with page_for(browser, app, dist, elf, identity, assets, []) as (page, origin):
            def record(response):
                request = response.request
                if request.method == "POST" and urlsplit(response.url).path == BASE:
                    payload = request.post_data_json
                    posts.append([response.status, bool(payload.get("overwrite_existing")), bool(payload.get("replace_outbound_proxy"))])
            page.on("response", record)
            page.goto(origin+"/admin/accounts")
            page.locator("table").first.wait_for()
            submit_preview(page, native)
            if native:
                button = page.get_by_role("button", name="Confirm overwrite", exact=True)
                toggle = page.get_by_role("checkbox", name="Also replace", exact=False)
            else:
                button = page.get_by_test_id("confirm-overwrite")
                toggle = page.get_by_test_id("replace-outbound-proxy")
            expect(button).to_be_visible()
            expect(toggle).not_to_be_checked()
            states.append(observed())
            if confirm:
                button.click()
                if native:
                    expect(page.locator("#create-account-form")).not_to_be_visible()
                else:
                    expect(page.get_by_test_id("result-success")).to_be_visible()
            else:
                page.get_by_role("button", name="Cancel" if native else "Close", exact=True).last.click()
                expect(button).not_to_be_visible()
            states.append(observed())
    assert states[:3] == [[[IDENT,"before",False]]]*3, states
    assert len(states[3]) == 1 and states[3][0][0] == IDENT and states[3][0][1] != "before" and states[3][0][2], states
    assert posts == [[409,False,False],[409,False,False],[200,True,False]], posts
    return {"requests":posts,"rows":states,"verified_assets":assets}


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    for name in ("reference_dist","reference_elf","candidate_dist","candidate_elf","output"):
        parser.add_argument(name,type=Path)
    parser.add_argument("--native",action="store_true")
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome",headless=True)
        cases = {
            "vreference":exercise(browser,"vreference",args.reference_dist,args.reference_elf,False),
            "latest":exercise(browser,"latest",args.candidate_dist,args.candidate_elf,args.native),
        }
        browser.close()
    args.output.write_text(json.dumps(cases,sort_keys=True)+"\n")
    print("preview, dismissal and explicit confirmation passed on both builds")
