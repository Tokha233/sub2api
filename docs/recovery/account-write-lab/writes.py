"""Compare administrator account creation, duplicate handling, ownership, and rollback."""
import argparse
import json
import sys
from datetime import datetime, timedelta
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "account-directory-lab"))
from fixture import GROUP, KEY, api, g, prepare

BASE = "/api/v1/admin/accounts"
PAIR = GROUP+500
PROXY = 860801
FIXED = "2022-03-04T05:06:07Z"


def literal(s):
    return "'" + s.replace("'", "''") + "'"


def snapshot(app, pattern):
    # This namespace contains synthetic records only. Store credential presence and
    # the nonsecret URL. The request cases separately test identity equality.
    return json.loads(g.sql(app, f"""SELECT coalesce(jsonb_agg(to_jsonb(s) ORDER BY id),'[]')
        FROM (SELECT a.id, to_jsonb(a)-'credentials' AS account,
          a.credentials->>'base_url' AS url, a.credentials ? 'api_key' AS has_key,
          (SELECT coalesce(jsonb_agg(jsonb_build_array(group_id,priority) ORDER BY priority,group_id),'[]')
              FROM account_groups WHERE account_id=a.id) AS groups,
          (SELECT vendor_id FROM vendor_account_bindings WHERE account_id=a.id) AS vendor,
          (SELECT count(*) FROM usage_logs WHERE account_id=a.id) AS historic_usage
          FROM accounts a WHERE lower(btrim(name)) LIKE {literal('wflow-'+pattern+'%')}) s"""))


def canonical(v, begin, end):
    if isinstance(v,list):
        return [canonical(x,begin,end) for x in v]
    if not isinstance(v,dict):
        return v
    out = {}
    for k,x in v.items():
        if k in ("created_at","updated_at") and isinstance(x,str):
            stamp = datetime.fromisoformat(x.replace("Z","+00:00"))
            if stamp >= begin:
                assert stamp <= end+timedelta(milliseconds=2), (k,x)
                x = "<observed during fixture>"
        out[k] = canonical(x,begin,end)
    return out


def clock(app):
    return datetime.fromisoformat(g.sql(app,"SELECT clock_timestamp()"))


def run(app):
    assert g.sql(app,"SELECT current_database()") == "app_"+app
    begin = clock(app)
    tokens,vendor,peer,admin = prepare(app)
    g.sql(app, f"""INSERT INTO groups(id,name,created_at,updated_at) VALUES({PAIR},'write second group','2023-01-01','2023-01-01');
        UPDATE groups SET created_at='2023-01-01',updated_at='2023-01-01' WHERE id={GROUP};
        INSERT INTO proxies(id,name,protocol,host,port,created_at,updated_at) VALUES
        ({PROXY},'inert-local-a','http','127.0.0.1',1,'2023-01-01','2023-01-01'),
        ({PROXY+1},'inert-local-b','http','127.0.0.1',2,'2023-01-01','2023-01-01')""")
    g.sql(app,f"""INSERT INTO proxy_health(proxy_id,health_status,health_reason,consecutive_failures,consecutive_successes,
         last_failure_at,last_success_at,last_probe_at,next_probe_at,frozen_at,freeze_source)
         VALUES({PROXY},'healthy','inventory observation',2,3,'2024-01-01','2024-01-02','2024-01-03','2033-01-01','2024-01-04','manual')""")
    result = {}
    def step(label, pattern, data=None, role="admin", batch=False, replay=None):
        pattern = pattern.lower()
        before = snapshot(app,pattern)
        g.sql(app, f"SELECT setval('accounts_id_seq',{863000+16*len(result)},false)")
        body = {"name":"wflow-"+pattern, "type":"apikey", "platform":"anthropic", "credentials":{}, **(data or {})}
        if batch:
            url, body = BASE+"/batch",data
        else:
            url = BASE
        reply = g.call("http",app,Method="POST",Path=url,Token=tokens[role],Payload=json.dumps(body),IdempotencyKey=replay or "")
        assert not reply.get("Error"), label
        c, resp = reply["Status"], reply["Body"]
        after = snapshot(app,pattern)
        existing = {x["id"]:x for x in before}
        times = {str(x["id"]):{k:existing[x["id"]]["account"][k]==x["account"][k] for k in ("created_at","updated_at")}
                 for x in after if x["id"] in existing}
        read = None
        if c==200 and not batch:
            read = api(app,"GET",BASE+"/"+str(resp["data"]["id"]),tokens["admin"])
        row = {"status":c,"response":resp,"rows":after,"stable":before==after,"timestamps_preserved":times,
               "replayed":reply.get("IdempotencyReplayed","")}
        if read is not None:
            row["subsequent_read"] = list(read)
        result[label] = canonical(row, begin, clock(app))
        return (resp.get("data") or {}).get("id") if not batch else None

    ident = step("new","basic",{"notes":"first","priority":8,"concurrency":3,"rate_multiplier":0.5,
              "load_factor":2,"group_ids":[PAIR,GROUP],"proxy_id":PROXY,"extra":{"label":"first"}})
    assert ident
    g.sql(app,f"""UPDATE accounts SET created_at='{FIXED}',updated_at='{FIXED}',status='disabled',schedulable=false,
        last_used_at='{FIXED}',error_message='maintenance',rate_limited_at='{FIXED}',rate_limit_reset_at='2032-01-01',
        temp_unschedulable_until='2032-01-01',temp_unschedulable_reason='manual',session_window_status='limited',
        overload_until='2032-01-01' WHERE id={ident};
        INSERT INTO usage_logs(user_id,api_key_id,account_id,model,request_id,created_at)
            VALUES({admin},{KEY},{ident},'synthetic','write-history','2023-01-01')""")
    step("duplicate","basic")
    step("case-and-space","basic",{"name":"  WFLOW-BASIC  "})
    step("replace","basic",{"overwrite_existing":True,"notes":"second","priority":19,"concurrency":7,
         "group_ids":[GROUP,PAIR],"extra":{"label":"second"},"load_factor":5,"expires_at":1990000000,
         "rate_multiplier":2,"proxy_id":PROXY+1})
    step("replace-defaults","basic",{"overwrite_existing":True})
    step("replace-proxy","basic",{"overwrite_existing":True,"proxy_id":PROXY+1,"replace_outbound_proxy":True})
    step("clear-proxy","basic",{"overwrite_existing":True,"replace_outbound_proxy":True})
    g.sql(app,f"UPDATE accounts SET deleted_at='{FIXED}' WHERE id={ident}")
    step("archived-conflict","basic")
    step("revive","basic",{"overwrite_existing":True,"group_ids":[PAIR]})
    step("normal-read-after-revive","basic")
    for role in ("anonymous","member","owner","peer"):
        step("denied-"+role,"basic",{"overwrite_existing":True},role=role)

    step("owned-new","ownership",{"vendor_id":vendor})
    step("owned-conflict","ownership",{"vendor_id":vendor})
    step("other-owner","ownership",{"vendor_id":peer})
    step("other-owner-replace","ownership",{"vendor_id":peer,"overwrite_existing":True})
    step("same-owner-replace","ownership",{"vendor_id":vendor,"overwrite_existing":True})
    step("admin-existing-owner","ownership",{"overwrite_existing":True})
    step("platform-new","platform")
    step("unbound-versus-vendor","platform",{"vendor_id":peer,"overwrite_existing":True})
    step("missing-vendor","bad-owner",{"vendor_id":990099})
    step("zero-vendor","bad-zero",{"vendor_id":0})
    step("negative-vendor","bad-negative",{"vendor_id":-2})
    g.sql(app,f"UPDATE vendors SET status='suspended' WHERE id={vendor}")
    try:
        step("inactive-new","inactive",{"vendor_id":vendor})
        step("inactive-replace","ownership",{"vendor_id":vendor,"overwrite_existing":True})
    finally:
        g.sql(app,f"UPDATE vendors SET status='active' WHERE id={vendor}")
    # Creator attribution is retained when known and claimed on first overwrite when absent.
    member = int(g.sql(app,"SELECT id FROM users WHERE username='member'"))
    g.sql(app,f"UPDATE accounts SET created_by={member} WHERE id={ident}")
    step("keep-earlier-creator","basic",{"overwrite_existing":True})
    g.sql(app,f"UPDATE accounts SET created_by=NULL WHERE id={ident}")
    step("claim-legacy-creator","basic",{"overwrite_existing":True})

    marker = "INERT-ACCOUNT-ID-FIXTURE"
    url = "https://example.invalid/accounting"
    for label,name,endpoint,key,platform in (
        ("key-new","key-a",url,marker,"anthropic"),("same-key-renamed","key-b",url,marker,"anthropic"),
        ("same-name-other-key","key-a",url,"second-fixture","anthropic"),
        ("trimmed-key-url","key-c"," "+url+"/// "," "+marker+" ","anthropic"),
        ("different-endpoint","key-a",url.upper(),marker,"anthropic"),("other-platform","key-a",url,marker,"openai"),
        ("changed-key-case","key-d",url,marker.lower(),"anthropic")):
        step(label,"key-",{"name":"wflow-"+name,"platform":platform,"credentials":{"api_key":key,"base_url":endpoint}})
    for label, archived in (("live-live",()),("old-live",(0,)),("live-old",(1,)),("old-old",(0,1))):
        for i in range(2):
            rowid = 870000 + 2*len(result) + i
            deletion = "'2023-03-01'" if i in archived else "NULL"
            g.sql(app,f"INSERT INTO accounts(id,name,platform,type,deleted_at,created_at,updated_at) "
                      f"VALUES({rowid},'wflow-{label}','anthropic','apikey',{deletion},'{FIXED}','{FIXED}')")
        step("legacy-"+label,label)
    for row, (label,creator,owner,requested) in enumerate((
        ("mine",admin,None,None),("other",member,None,None),("unknown",None,None,None),
        ("other-bound",member,vendor,None),("same-vendor",member,vendor,vendor),
        ("unknown-same-vendor",None,vendor,vendor),("foreign-vendor",admin,vendor,peer),
        ("unbound",admin,None,vendor),
    )):
        name="archive-"+label
        id_ = 871000+row
        g.sql(app,f"INSERT INTO accounts(id,name,type,platform,created_by,deleted_at,created_at,updated_at) "
              f"VALUES({id_},'wflow-{name}','apikey','anthropic',{creator or 'NULL'},'{FIXED}','{FIXED}','{FIXED}'); "
              f"INSERT INTO usage_logs(user_id,api_key_id,account_id,model,request_id,created_at) "
              f"VALUES({admin},{KEY},{id_},'fixture','write-archive-{id_}','2023-01-01')")
        if owner:
            g.sql(app,f"INSERT INTO vendor_account_bindings(vendor_id,account_id) VALUES({owner},{id_})")
        options={"vendor_id":requested} if requested else {}
        step("archive-preview-"+label,name,options)
        step("archive-confirm-"+label,name,{**options,"overwrite_existing":True})
    step("bad-group-create","rollback-new",{"group_ids":[999831]})
    step("duplicate-group-create","rollback-duplicate",{"group_ids":[GROUP,GROUP]})
    step("bad-group-replace","basic",{"overwrite_existing":True,"group_ids":[999831]})
    step("duplicate-group-replace","basic",{"overwrite_existing":True,"group_ids":[GROUP,GROUP]})
    step("replay-new","idempotent",replay="ordinary-create-same")
    step("replay-same","idempotent",replay="ordinary-create-same")
    step("replay-changed-request","idempotent",{"priority":8},replay="ordinary-create-same")
    item={"name":"wflow-batch","platform":"anthropic","type":"apikey","credentials":{}}
    step("mixed-batch","batch",{"accounts":[item,item,{**item,"overwrite_existing":True},{**item,"vendor_id":0}]},batch=True)

    # Keep simultaneous inserts in flight long enough to exercise duplicate locks on an empty namespace.
    g.sql(app, """CREATE FUNCTION write_fixture_delay() RETURNS trigger LANGUAGE plpgsql AS
         $$ BEGIN IF NEW.name='wflow-concurrent' THEN PERFORM pg_sleep(0.12); END IF; RETURN NEW; END $$;
         CREATE TRIGGER write_fixture_delay BEFORE INSERT ON accounts FOR EACH ROW EXECUTE FUNCTION write_fixture_delay()""")
    try:
        g.sql(app,"SELECT setval('accounts_id_seq',875000,false)")
        res = g.call("fixture-account-create-race",app)
        assert not res.get("Error"),res.get("Error")
        result["concurrent"]={"statuses":res["Body"],"rows":canonical(snapshot(app,"concurrent"),begin,clock(app))}
    finally:
        g.sql(app,"DROP TRIGGER write_fixture_delay ON accounts; DROP FUNCTION write_fixture_delay()")
    return result


if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("output",type=Path)
    parser.add_argument("--baseline",action="store_true")
    args=parser.parse_args()
    pair={app:run(app) for app in ("vreference","latest")}
    args.output.write_text(json.dumps(pair,sort_keys=True)+"\n")
    diff=[k for k,v in pair["vreference"].items() if pair["latest"][k]!=v]
    print(len(pair["latest"]),"cases,",len(diff),"different",diff[:12])
    if not args.baseline:
        assert not diff,diff
