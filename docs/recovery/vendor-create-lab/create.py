"""Original and restored vendor self-service creation in two isolated fixture databases."""
import argparse
import json
import sys
from datetime import datetime, timedelta
from pathlib import Path

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"vendor-health-lab"))
from compare import api, g, setup

BASE = "/api/v1/vendor/accounts"
GROUP = 887001
PROXY = 887104


def timestamp(app):
    return datetime.fromisoformat(g.sql(app,"SELECT clock_timestamp()"))


def normalize(value, start, end):
    if isinstance(value,list):
        return [normalize(x,start,end) for x in value]
    if not isinstance(value,dict):
        return value
    result = {}
    for key,v in value.items():
        if key in ("created_at","updated_at") and isinstance(v,str):
            dt = datetime.fromisoformat(v.replace("Z","+00:00"))
            assert start <= dt <= end+timedelta(milliseconds=2), (key,v)
            v = "<verified fixture time>"
        result[key] = normalize(v,start,end)
    return result


def run(app):
    owner,tokens=setup(app)
    assert g.sql(app,"SELECT current_database()")=="app_"+app
    assert g.sql(app,"SELECT count(*) FROM accounts WHERE id BETWEEN 889000 AND 889999")=="0"
    g.sql(app,f"""INSERT INTO groups(id,name,platform) SELECT {GROUP}+i,'vendor create fixture '||i,'anthropic' FROM generate_series(0,2) i;
        INSERT INTO vendor_group_bindings(vendor_id,group_id) VALUES ({owner},{GROUP}),({owner},{GROUP+1});
        INSERT INTO proxies(id,name,protocol,host,port) VALUES({PROXY},'unused local accounting fixture','http','127.0.0.1',1);
        INSERT INTO vendor_proxy_bindings(vendor_id,proxy_id) VALUES({owner},{PROXY})""")
    origin=timestamp(app)
    result={}
    def step(label, fields=None, role="owner", policy=None, exact=False, name=None):
        ident=889000+len(result)*4
        g.sql(app,f"SELECT setval('accounts_id_seq',{ident},false)")
        labelname=name or label
        usual={"name":"vledger-"+labelname,"platform":"anthropic","type":"apikey",
               "credentials":{"api_key":"INERT-LOCAL-"+labelname,"base_url":"https://example.invalid/ledger/"+labelname}}
        payload=(fields or {}) if exact else {**usual,**(fields or {})}
        current={}
        if policy:
            for col,val in policy.items():
                assert col in ("max_accounts","max_pending_accounts","max_concurrency_per_account","max_priority","require_account_approval","can_create_accounts")
                current[col]=g.sql(app,f"SELECT {col}::text FROM vendor_self_service_policies WHERE vendor_id={owner}")
                assert current[col].isdecimal() or current[col] in ("false","true")
                g.sql(app,f"UPDATE vendor_self_service_policies SET {col}={val} WHERE vendor_id={owner}")
        try:
            code,body=api(app,"POST",BASE,tokens[role],payload)
            visible=json.loads(g.sql(app,f"""SELECT COALESCE(jsonb_agg(jsonb_build_object(
                'account',to_jsonb(a)-'credentials','credential_keys',ARRAY(SELECT jsonb_object_keys(a.credentials) ORDER BY 1),
                'base_url',a.credentials->>'base_url','key_matches',a.credentials->>'api_key' LIKE 'INERT-LOCAL-%',
                'binding', (SELECT to_jsonb(b)-'id' FROM vendor_account_bindings b WHERE b.account_id=a.id),
                'metadata',(SELECT to_jsonb(m) FROM vendor_account_metadata m WHERE m.account_id=a.id),
                'groups',ARRAY(SELECT jsonb_build_array(group_id,priority) FROM account_groups WHERE account_id=a.id ORDER BY priority,group_id),
                'audit',ARRAY(SELECT jsonb_build_object('action',action,'resource_type',resource_type,'vendor_id',vendor_id,'metadata',metadata)
                    FROM vendor_audit_logs WHERE resource_type='account' AND resource_id=a.id ORDER BY id)
                ) ORDER BY a.id),'[]') FROM accounts a WHERE a.id BETWEEN 889000 AND 889999 AND
                  (a.id BETWEEN {ident} AND {ident+3} OR a.name='vledger-{labelname}')"""))
            row={"status":code,"response":body,"rows":visible}
            if code==201 and body.get("data"):
                row["subsequent_read"]=list(api(app,"GET",BASE+"/"+str(body["data"]["id"]),tokens["owner"]))
            result[label]=normalize(row,origin,timestamp(app))
        finally:
            for col,val in current.items():
                g.sql(app,f"UPDATE vendor_self_service_policies SET {col}={val} WHERE vendor_id={owner}")

    step("anonymous",role="anonymous")
    step("member",role="member")
    step("admin",role="admin")
    step("empty",exact=True)
    step("denied",policy={"can_create_accounts":"false"})
    step("disabled-empty",policy={"can_create_accounts":"false"},exact=True)
    step("simple")
    step("repeated",name="simple")
    step("other-name-same-key",{"credentials":{"base_url":"https://example.invalid/ledger/simple","api_key":"INERT-LOCAL-simple"}})
    step("simple-again",{"overwrite_existing":True},name="simple")
    step("full",{"group_ids":[GROUP+1,GROUP],"notes":"  monthly billing  ","concurrency":7,"priority":8,"auto_pause_on_expired":False,
                 "rate_multiplier":1.25,"load_factor":7,"expires_at":1950000000,"proxy_id":PROXY,"extra":{"label":"fixture","base_rpm":12}})
    step("ungranted-group",{"group_ids":[GROUP+2]})
    step("mixed-groups",{"group_ids":[GROUP,GROUP+2]})
    step("repeat-groups",{"group_ids":[GROUP,GROUP]})
    step("unknown-group",{"group_ids":[998200]})
    step("zero-group",{"group_ids":[0]})
    step("unknown-proxy",{"proxy_id":998201})
    step("zero-proxy",{"proxy_id":0})
    step("wrong-platform",{"platform":"fixture-disabled-platform"})
    step("wrong-type",{"type":"fixture-unused-type"})
    step("space-platform",{"platform":" ANTHROPIC "})
    step("space-name",{"name":"  vledger-space-name  "})
    step("whitespace-name",{"name":"  "})
    step("null-creds",{"credentials":None})
    step("empty-creds",{"credentials":{}})
    step("url-only",{"credentials":{"base_url":"https://example.invalid/url-only"}})
    step("key-only",{"credentials":{"api_key":"INERT-LOCAL-KEY-ONLY"}})
    step("empty-key",{"credentials":{"api_key":""}})
    step("notes-blank",{"notes":"  "})
    step("auto-pause-true",{"auto_pause_on_expired":True,"expires_at":0})
    step("negative-limit",{"concurrency":-5,"priority":-8})
    step("zero-limits",{"priority":0,"concurrency":0})
    step("clamp",{"concurrency":8,"priority":7},policy={"max_concurrency_per_account":2,"max_priority":3})
    step("numeric",{"rate_multiplier":0,"load_factor":0,"expires_at":1950000000})
    step("openai",{"platform":"openai","credentials":{"base_url":"https://example.invalid/ledger/openai","api_key":"INERT-LOCAL-OPENAI"}})
    step("review",policy={"require_account_approval":"true"})
    step("pending-cap",policy={"require_account_approval":"true","max_pending_accounts":1})
    step("account-cap",policy={"max_accounts":1})
    g.sql(app,f"UPDATE groups SET vendor_assignable=true WHERE id BETWEEN {GROUP} AND {GROUP+2}")
    step("ordered-grants",{"group_ids":[GROUP+1,0,GROUP,GROUP+1,-1]})
    step("partial-grants",{"group_ids":[GROUP,GROUP+2]})
    step("supplied",{"group_ids":[GROUP+1,GROUP],"notes":"  monthly billing  ","concurrency":7,"priority":8,"auto_pause_on_expired":False,
                     "rate_multiplier":1.25,"load_factor":7,"expires_at":1950000000,"proxy_id":PROXY,"extra":{"base_rpm":12}})
    step("negative-rate",{"rate_multiplier":-1})
    step("large-rate",{"rate_multiplier":1000001})
    step("large-load",{"load_factor":10001})
    step("negative-expiry",{"expires_at":-3})
    step("invalid-extra",{"extra":{"base_rpm":"ordinary"}})
    step("quota-extra",{"extra":{"base_tpm":22,"max_sessions":3,"window_cost_limit":1.75,"window_cost_sticky_reserve":1}})
    step("credential-option",{"credentials":{"api_key":"INERT-LOCAL-OPTION","fixture_note":"unit"}})
    step("model-map",{"credentials":{"api_key":"INERT-LOCAL-MAP","model_mapping":{"test":"test-v2"}}})
    step("owned-duplicate",name="supplied")
    step("owned-overwrite",{"overwrite_existing":True},name="supplied")
    step("owned-clear-reference",{"overwrite_existing":True,"replace_outbound_proxy":True},name="supplied")
    step("different-owner-conflict",role="peer",name="simple")
    step("policy-reference",{"policy_template_id":998002})
    step("pending-approval-off",policy={"require_account_approval":"false","max_pending_accounts":1})
    step("cap-preview",name="simple",policy={"max_accounts":1})
    step("cap-edit",{"overwrite_existing":True},name="simple",policy={"max_accounts":1})
    step("cap-new-confirm",{"overwrite_existing":True},policy={"max_accounts":1})
    step("queue",{"extra":{"rpm_strategy":"tiered","rpm_sticky_buffer":4,"session_idle_timeout_minutes":5,"user_msg_queue_enabled":True,"user_msg_queue_mode":"fifo"}})
    step("invalid-queue",{"extra":{"user_msg_queue_enabled":"true"}})
    step("invalid-strategy",{"extra":{"rpm_strategy":"unavailable"}})
    step("billing-config",{"platform":"openai","extra":{"openai_long_context_billing_enabled":True},"credentials":{"api_key":"INERT-LOCAL-CATALOG","api_protocol":"responses","compact_model_mapping":{"start":"end"}}})
    step("platform-managed-setting",{"extra":{"upstream_billing_rate_sync_enabled":False}})
    peer=int(g.sql(app,"SELECT id FROM vendors WHERE username='peer'"))
    g.sql(app,f"UPDATE vendors SET status='suspended' WHERE id={peer}")
    try:
        step("suspended",role="peer")
    finally:
        g.sql(app,f"UPDATE vendors SET status='active' WHERE id={peer}")
    # Each of the eight ordinary independent creates is within the vendor's allowance.
    race=g.call("fixture-vendor-create-together",app)
    assert not race.get("Error"),race.get("Error")
    rows=json.loads(g.sql(app,f"""SELECT coalesce(jsonb_agg(jsonb_build_array(name, b.vendor_id, m.review_status,
        a.credentials->>'api_key'=replace(name,'vledger-together-','INERT-LOCAL-TOGETHER-'),
        (SELECT count(*) FROM vendor_audit_logs WHERE action='account.create' AND resource_id=a.id AND vendor_id={peer}))
        ORDER BY name),'[]') FROM accounts a LEFT JOIN vendor_account_bindings b ON b.account_id=a.id
        LEFT JOIN vendor_account_metadata m ON m.account_id=a.id WHERE name LIKE 'vledger-together-%'"""))
    result["parallel-new"]={"statuses":race["Body"],"rows":rows}
    return result

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("output",type=Path)
    parser.add_argument("--baseline",action="store_true")
    args=parser.parse_args()
    data={app:run(app) for app in ("vreference","latest")}
    args.output.write_text(json.dumps(data,sort_keys=True)+"\n")
    diff=[k for k in data["vreference"] if data["vreference"][k]!=data["latest"][k]]
    print(len(data["latest"]),"cases,",len(diff),"different",diff)
    if not args.baseline: assert not diff,diff
