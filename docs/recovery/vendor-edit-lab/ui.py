"""Submit the deployed supplier editor, reload the page, and reopen the saved account."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"redeem-lab"))
from browser import expect, g, page_for, success, sync_playwright

ACCOUNT=901200
PATH="/api/v1/vendor/accounts"
NOTE="Quarterly supplier reconciliation"

def run(browser,app,dist,elf):
    assert g.sql(app,"SELECT current_database()")=="app_"+app
    assert g.sql(app,f"SELECT count(*) FROM accounts WHERE id={ACCOUNT}")=="0"
    g.sql(app,f"SELECT setval('accounts_id_seq',{ACCOUNT},false)")
    login=success(app,"POST","/api/v1/vendor/auth/login",data={"email":"account-maintenance-owner@example.test",
        "password":(g.GUEST/"synthetic-pass").read_text()})
    token=login["access_token"]
    created=success(app,"POST",PATH,token,{"name":"edit-clean-browser","platform":"anthropic","type":"apikey",
        "credentials":{"api_key":"INERT-LOCAL-BROWSER-EDIT","base_url":"https://example.invalid/vendor-edit"},
        "priority":10,"concurrency":4,"rate_multiplier":1.25})
    assert created["id"]==ACCOUNT
    assets,requests={},[]
    with page_for(browser,app,dist,elf,{"user":{"id":0,"role":"vendor"},"access_token":""},assets,[]) as (pg,origin):
        pg.context.add_init_script("localStorage.setItem('vendor_token',"+json.dumps(token)+")")
        def remember(res):
            path=urlsplit(res.url).path
            if (res.request.method,path) in (("POST",PATH+"/check-mixed-channel"),("PUT",PATH+f"/{ACCOUNT}")):
                body=res.request.post_data_json
                requests.append({"method":res.request.method,"path":path,"status":res.status,"fields":sorted(body),
                    "public_setting_names":sorted(body.get("credential_settings") or {})})
        pg.on("response",remember)
        pg.goto(origin+"/vendor/dashboard?tab=accounts")
        row=pg.locator("table tr").filter(has_text=f"#{ACCOUNT}").first
        row.get_by_text("Edit",exact=True).click()
        dialog=pg.get_by_role("dialog").last
        dialog.get_by_placeholder("Enter notes").fill(NOTE)
        with pg.expect_response(lambda res:res.request.method=="PUT" and urlsplit(res.url).path==PATH+f"/{ACCOUNT}") as sent:
            dialog.get_by_role("button",name="Update",exact=True).click()
        assert sent.value.status==200
        expect(dialog).not_to_be_visible()
        pg.reload()
        row.get_by_text("Edit",exact=True).click()
        expect(dialog.get_by_placeholder("Enter notes")).to_have_value(NOTE)
        saved=dialog.get_by_placeholder("Enter notes").input_value()
    state=json.loads(g.sql(app,f"""SELECT jsonb_build_array(a.notes,a.rate_multiplier,a.concurrency,a.priority,v.username,m.review_status,
        (SELECT count(*) FROM vendor_audit_logs WHERE resource_id=a.id AND action='account.update'))
        FROM accounts a JOIN vendor_account_bindings b ON b.account_id=a.id JOIN vendors v ON v.id=b.vendor_id
        JOIN vendor_account_metadata m ON m.account_id=a.id WHERE a.id={ACCOUNT}"""))
    assert state==[NOTE,1.25,4,10,"owner","approved",1],state
    assert [r["status"] for r in requests]==[200,200],requests
    return {"saved_note":saved,"row":state,"requests":requests,"verified_assets":assets}

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    for k in ("reference_dist","reference_elf","candidate_dist","candidate_elf","output"):
        parser.add_argument(k,type=Path)
    args=parser.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel="chrome",headless=True)
        pair={"vreference":run(b,"vreference",args.reference_dist,args.reference_elf),
            "latest":run(b,"latest",args.candidate_dist,args.candidate_elf)}
        b.close()
    for k in ("saved_note","row","requests"):assert pair["latest"][k]==pair["vreference"][k],k
    args.output.write_text(json.dumps(pair,sort_keys=True)+"\n")
