"""Run the deployed vendor account wizard with only inert local credentials."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"redeem-lab"))
from browser import expect, g, page_for, success, sync_playwright

NAME="vendor-ui-ledger"
BASE="/api/v1/vendor/accounts"


def run(browser,app,dist,elf):
    assert g.sql(app,"SELECT current_database()")=="app_"+app
    assert g.sql(app,f"SELECT count(*) FROM accounts WHERE name='{NAME}'")=="0"
    assert g.sql(app,"SELECT count(*) FROM accounts WHERE id=895001")=="0"
    g.sql(app,"SELECT setval('accounts_id_seq',895001,false)")
    login=success(app,"POST","/api/v1/vendor/auth/login",data={"email":"account-maintenance-owner@example.test",
                 "password":(g.GUEST/"synthetic-pass").read_text()})
    assets,posts,states={},[],[]
    for duplicate in (False,True):
        with page_for(browser,app,dist,elf,{"user":{"id":0,"role":"vendor"},"access_token":""},assets,[]) as (pg,origin):
            pg.context.add_init_script("localStorage.setItem('vendor_token',"+json.dumps(login["access_token"])+")")
            def record(response):
                if response.request.method=="POST" and urlsplit(response.url).path==BASE:
                    body=response.request.post_data_json
                    posts.append({"status":response.status,"fields":sorted(body),"credential_fields":sorted(body["credentials"]),
                                  "extra_fields":sorted(body.get("extra") or {}),"overwrite":bool(body.get("overwrite_existing"))})
            pg.on("response",record)
            pg.goto(origin+"/vendor/dashboard?tab=accounts")
            pg.get_by_test_id("vendor-account-create").click()
            pg.get_by_text("API Key",exact=True).last.click()
            pg.get_by_test_id("account-name").fill(NAME)
            pg.get_by_test_id("next-basic").click()
            pg.get_by_test_id("api-base-url").fill("https://example.invalid/vendor-ui")
            pg.get_by_test_id("api-key").fill("INERT-LOCAL-UI-ACCOUNT")
            pg.get_by_test_id("next-credentials").click()
            if pg.get_by_test_id("next-template").is_visible():
                pg.get_by_test_id("next-template").click()
            with pg.expect_response(lambda res: res.request.method=="POST" and urlsplit(res.url).path==BASE):
                pg.get_by_test_id("create-account").click()
            if duplicate:
                expect(pg.get_by_test_id("result-error")).to_contain_text("account already exists")
                pg.get_by_role("button",name="Close",exact=True).last.click()
                expect(pg.get_by_test_id("result-step")).not_to_be_visible()
            else:
                expect(pg.locator("[role=dialog]")).not_to_be_visible()
            states.append(json.loads(g.sql(app,f"""SELECT jsonb_agg(jsonb_build_array(a.id,v.username,m.review_status,a.schedulable,
               (SELECT count(*) FROM vendor_audit_logs WHERE action='account.create' AND resource_id=a.id)))
               FROM accounts a JOIN vendor_account_bindings b ON b.account_id=a.id JOIN vendors v ON v.id=b.vendor_id
               JOIN vendor_account_metadata m ON m.account_id=a.id WHERE a.name='{NAME}'""")))
    assert [p["status"] for p in posts]==[201,409],posts
    assert states[0]==states[1] and len(states[0])==1 and states[0][0][1:]==["owner","approved",True,1],states
    return {"posts":posts,"rows":states,"verified_assets":assets}


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    for name in ("reference_dist","reference_elf","candidate_dist","candidate_elf","output"):
        parser.add_argument(name,type=Path)
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel="chrome",headless=True)
        pair={"vreference":run(browser,"vreference",args.reference_dist,args.reference_elf),
              "latest":run(browser,"latest",args.candidate_dist,args.candidate_elf)}
        browser.close()
    for key in ("posts","rows"):assert pair["latest"][key]==pair["vreference"][key],key
    args.output.write_text(json.dumps(pair,sort_keys=True)+"\n")
