"""Compare filtered pages, ownership, billing totals and reporting failures using the two guest services."""
import argparse
import json
import time
from datetime import datetime
from pathlib import Path
from urllib.parse import urlencode

from fixture import ACCOUNT, FIRST, GROUP, KEY, api, g, prepare

BASE = "/api/v1/admin/accounts"
FIELDS = ("id", "name", "status", "vendor_id", "vendor_username", "created_by", "created_by_username", "owner_known",
          "req_24h", "limited_24h", "success_rate_24h", "total_cost", "total_cost_including_zero_output", "current_rpm", "current_concurrency")

def utc(value):
    return datetime.fromisoformat(value.replace("Z", "+00:00"))

def run(app):
    tokens, vendor, peer, creator = prepare(app)
    rows = {}
    def page(label, query, role="admin"):
        c,b = api(app,"GET",BASE+"?"+urlencode(query),tokens[role])
        if c == 200:
            d = b["data"]
            b = {**b, "data": {**d, "items": [{k:x[k] for k in FIELDS if k in x} for x in d["items"]]}}
        rows[label] = [c,b]

    def summary(label, query, role="admin"):
        start = utc(g.sql(app,"SELECT clock_timestamp()"))
        c,b = api(app,"GET",BASE+"/pool-summary?"+urlencode(query),tokens[role])
        if c == 200:
            d = b["data"]
            end = utc(g.sql(app,"SELECT clock_timestamp()"))
            for key in ("rpm_observed_at","usage_observed_at"):
                if d.get(key):
                    observed = utc(d[key])
                    assert start <= observed <= end, (key, observed, start, end)
                    if key == "rpm_observed_at":
                        assert utc(d["rpm_window_started_at"]) == observed.replace(second=0,microsecond=0)
                        assert (utc(d["rpm_window_ends_at"])-utc(d["rpm_window_started_at"])).total_seconds()==60
                        d["rpm_window_started_at"],d["rpm_window_ends_at"]="<minute start>","<minute end>"
                    d[key]="<checked observation>"
        rows[label] = [c,b]

    filters = {
        "all":{}, "vendor":{"owner": f"vendor:{vendor}"}, "numeric-owner":{"owner":peer},
        "platform-owner":{"owner":"__platform__"}, "creator":{"owner":f"admin:{creator}"},
        "wrong-creator":{"owner":"admin:999999"}, "no-vendor":{"owner":"vendor:999999"},
        "group":{"group": GROUP}, "ungrouped":{"group":"__none__"}, "group-alias":{"group":"ungrouped"},
        "missing-group":{"group":999999}, "vendor-group":{"group":GROUP,"owner":vendor},
        "active":{"status":"active"}, "disabled":{"status":"disabled"}, "inactive-alias":{"status":"inactive"},
        "error":{"status":"error"}, "held":{"status":"unschedulable"}, "available":{"status":"available"},
        "cooldown":{"status":"cooldown"}, "mixed-case":{"status":" ERROR "},
        "exact-search":{"query":"SaBlE"}, "email-search":{"query":"inventory_label@"},
        "underscore-literal":{"search":"_"}, "percent-literal":{"query":"%"}, "query-wins":{"query":"","search":"no such row"},
        "compound":{"query":"fern","status":"active","owner":f"admin:{creator}"},
        "type-platform":{"platform":"anthropic","type":"apikey"}, "invalid-status":{"status":"bad"},
        "invalid-group":{"group":-1}, "invalid-owner":{"owner":"admin:0"}, "invalid-direction":{"direction":"up"}
    }
    for label,query in filters.items():
        page("list/"+label,{"lite":1,**query})
        summary("summary/"+label,query)
    for sort in ("created_at","name","id","priority","status","last_used","total_cost","today_cost","req_24h","success","limited_24h","unknown"):
        for direction in ("asc","desc"):
            for index in (1,2):
                page(f"sort/{sort}/{direction}/{index}",{"lite":1,"sort":sort,"direction":direction,"page_size":3,"page":index})
    for label,q in (("sort-priority",{"sort":"id","sort_by":"name","direction":"desc","sort_order":"asc"}),
                    ("legacy-sort",{"sort_by":"id","sort_order":"asc"}),("past-end",{"page":99,"page_size":2})):
        page(label,{"lite":1,**q})
    for lite,flag in ((0,0),(0,1),(1,0),(1,1),(1,"invalid")):
        page(f"runtime/{lite}/{flag}",{"query":"sable","lite":lite,"include_runtime":flag})
    for role in ("anonymous","member","owner"):
        page("access/list/"+role,{"lite":1},role);summary("access/summary/"+role,{},role)
    # Check an ownership change through the normal administrator assignment endpoint.
    cache_path=BASE+"?query=sable&lite=1"
    def conditional(tag=""):
        reply=g.call("http",app,Method="GET",Path=cache_path,Token=tokens["admin"],IfNoneMatch=tag)
        return reply["Status"],reply.get("ETag",""),reply.get("Vary","")
    code, initial, vary=conditional()
    assert code==200 and len(initial.strip('"'))==64
    rows["cache/warm"]=[code,conditional(initial)[0],vary]
    c,b=api(app,"PUT",BASE+f"/{FIRST}/vendor",tokens["admin"],{"vendor_id":peer})
    rows["reassign"]=[c,b]
    try:
        status,new_tag,vary=conditional(initial)
        rows["cache/reassign"]=[status,new_tag!=initial,vary,conditional(new_tag)[0]]
        page("after-assignment/old",{"lite":1,"owner":vendor});page("after-assignment/new",{"lite":1,"owner":peer})
        summary("after-assignment/old",{"owner":vendor})
    finally:
        c,_=api(app,"PUT",BASE+f"/{FIRST}/vendor",tokens["admin"],{"vendor_id":vendor});assert c==200,c
    rows["cache/restore"]=[conditional(initial)[0],conditional()[1]==initial]
    for table in ("usage_logs","ops_error_logs","vendor_account_bindings"):
        g.sql(app,"ALTER TABLE "+table+" RENAME TO directory_fixture_maintenance")
        try:
            page("missing/"+table,{"query":"brass","lite":1,"include_runtime":1})
            summary("summary-missing/"+table,{"query":"brass"})
        finally:
            g.sql(app,"ALTER TABLE directory_fixture_maintenance RENAME TO "+table)
    # The guest's fixed local cache fixture seeds RPMs of 3 and 6 for these two test accounts.
    g.sql(app,"INSERT INTO accounts (id,name,platform,type,credentials,extra) VALUES (731001,'rpm-lab-a','openai','apikey','{}','{}'),(731002,'rpm-lab-b','openai','apikey','{}','{}') ON CONFLICT DO NOTHING")
    assert not g.call("dashboard-runtime-fixture",app).get("Error")
    while utc(g.sql(app,"SELECT clock_timestamp()")).second>54:
        time.sleep(0.25)
    g.sql(app,f"INSERT INTO usage_logs(user_id,api_key_id,account_id,request_id,model,created_at) SELECT {creator},{KEY},731001,'rpm-sample-'||i,'fixture',date_trunc('minute',now()) FROM generate_series(1,8) i")
    try:
        for label,action in (("both",None),("clock-off","pool-clock-off"),("restored","pool-cache-restore")):
            if action: assert not g.call(action,app).get("Error")
            page("runtime-sources/"+label,{"lite":1,"include_runtime":1,"query":"rpm-lab"})
            summary("summary-sources/"+label,{"query":"rpm-lab"})
    finally:
        assert not g.call("pool-cache-restore",app).get("Error")
        g.sql(app,"DELETE FROM usage_logs WHERE request_id LIKE 'rpm-sample-%'; DELETE FROM accounts WHERE id IN (731001,731002)")
    return rows

if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("output",type=Path)
    parser.add_argument("--baseline",action="store_true")
    args=parser.parse_args()
    result={a:run(a) for a in ("vreference","latest")}
    args.output.write_text(json.dumps(result,indent=2,ensure_ascii=False)+"\n")
    diff=[k for k,v in result["vreference"].items() if result["latest"][k]!=v]
    print("cases",len(result["latest"]),"different",len(diff),diff[:10])
    if not args.baseline:assert not diff,diff
