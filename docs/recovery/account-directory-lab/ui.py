"""Exercise ownership and billing columns in each release UI using its own embedded assets and HTTP service."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"redeem-lab"))
from browser import page_for
from checkout_fixture import success
from playwright.sync_api import expect,sync_playwright
import guest_client as g

def run(browser,app,dist,elf,native=False):
    identity=success(app,"POST","/api/v1/auth/login",data={"email":"operator@example.test","password":(g.GUEST/"synthetic-pass").read_text()})
    assets,states,loads={},{},[]
    with page_for(browser,app,dist,elf,identity,assets,[]) as (page,origin):
        def record(resp):
            url=urlsplit(resp.url)
            if url.path=="/api/v1/admin/accounts" and resp.request.method=="GET":
                loads.append({"status":resp.status,"params":parse_qs(url.query)})
        page.on("response",record)
        page.goto(origin+"/admin/accounts")
        if native:
            expect(page.get_by_text("sable",exact=True).first).to_be_visible()
            assert any(r["status"]==200 and r["params"].get("include_runtime")==["1"] for r in loads)
            return {"assets":assets,"native_requested_runtime":True}
        expect(page.get_by_text("sable",exact=True).first).to_be_visible()
        headers=page.locator("table thead th").all_text_contents()
        columns={key:next(i for i,h in enumerate(headers) if h.strip()==key) for key in
                 ["Account ID","Owner","Total Consumption","24h Requests","24h Success Rate","24h Rate Limits"]}
        def current(label,expected):
            page.wait_for_function("""([index,required]) => {
                const ids = [...document.querySelectorAll('tbody tr')].map(tr => tr.cells[index]?.innerText.trim());
                return ids.length===required.length && required.every(id=>ids.includes('#'+id));
            }""",arg=[columns["Account ID"],expected])
            table=page.locator("tbody tr").evaluate_all("""rows=>rows.map(row=>[...row.cells].map(c=>c.innerText.trim()))""")
            states[label]=[{k:cells[i] for k,i in columns.items()} for cells in table]
        current("all",[855020,*range(857101,857108)])
        for label,name,ids in [
            ("vendor","Vendor · owner",[855020,857101,857104]),
            ("peer","Vendor · peer",[857102,857105]),
            ("creator","Administrator · directory-operator",[857102,857103,857104]),
            ("platform","Platform Owned",[857103,857106,857107]),
            ("reset","All Owners",[855020,*range(857101,857108)]),
        ]:
            page.get_by_role("button",name="Owner",exact=True).click()
            page.get_by_role("option",name=name,exact=True).click()
            current(label,ids)
        sample=next(x for x in states["all"] if x["Account ID"]=="#857101")
        assert sample["Total Consumption"]=="$3.00" and sample["24h Requests"]=="3" and sample["24h Success Rate"]=="66.7%" and sample["24h Rate Limits"]=="1"
    return {"assets":assets,"states":states}

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    for key in ("original_dist","original_elf","restored_dist","restored_elf","output"):parser.add_argument(key,type=Path)
    parser.add_argument("--native",action="store_true");a=parser.parse_args()
    with sync_playwright() as p:
        b=p.chromium.launch(channel="chrome",headless=True)
        rows={"vreference":run(b,"vreference",a.original_dist,a.original_elf),"latest":run(b,"latest",a.restored_dist,a.restored_elf,a.native)}
        b.close()
    a.output.write_text(json.dumps(rows,indent=2,ensure_ascii=False)+"\n")
    if not a.native:assert rows["latest"]["states"]==rows["vreference"]["states"]
