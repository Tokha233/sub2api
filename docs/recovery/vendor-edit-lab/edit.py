"""Compare ordinary supplier account edits, historic billing and persisted reviews."""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"vendor-create-lab"))
from create import api, g, normalize, setup, timestamp

BASE = "/api/v1/vendor/accounts/"
ACCOUNT = 901101
GROUP = 901110
PROXY = 901120
KEY = 901150


def snapshot(app):
    return json.loads(g.sql(app,f"""SELECT jsonb_build_object(
        'account',to_jsonb(a)-'credentials',
        'credential_fields',ARRAY(SELECT jsonb_object_keys(a.credentials) ORDER BY 1),
        'public_credentials',a.credentials-'api_key',
        'key_preserved',a.credentials->>'api_key'='INERT-EDIT-KEY',
        'groups',ARRAY(SELECT jsonb_build_array(group_id,priority) FROM account_groups WHERE account_id=a.id ORDER BY priority,group_id),
        'owner',(SELECT vendor_id FROM vendor_account_bindings WHERE account_id=a.id),
        'review',(SELECT to_jsonb(m)-'created_at'-'updated_at' FROM vendor_account_metadata m WHERE account_id=a.id),
        'bill',(SELECT jsonb_build_array(total_cost,account_stats_cost,account_rate_multiplier) FROM usage_logs WHERE request_id='edit-historic-cost'),
        'audit_count',(SELECT count(*) FROM vendor_audit_logs WHERE action='account.update' AND resource_id=a.id),
        'last_audit',(SELECT jsonb_build_array(vendor_id,action,resource_type,metadata) FROM vendor_audit_logs
               WHERE action='account.update' AND resource_id=a.id ORDER BY id DESC LIMIT 1)
        ) FROM accounts a WHERE a.id={ACCOUNT}"""))


def run(app):
    owner,tokens=setup(app)
    assert g.sql(app,"SELECT current_database()")=="app_"+app
    assert g.sql(app,f"SELECT count(*) FROM accounts WHERE id={ACCOUNT}")=="0"
    start=timestamp(app)
    g.sql(app,f"""INSERT INTO groups(id,name,vendor_assignable,platform) SELECT {GROUP}+i,'edit billing group '||i,true,'anthropic' FROM generate_series(0,2) i;
        INSERT INTO vendor_group_bindings(vendor_id,group_id) VALUES({owner},{GROUP}),({owner},{GROUP+1});
        INSERT INTO proxies(id,name,protocol,host,port) VALUES({PROXY},'inert edit fixture','http','127.0.0.1',1);
        INSERT INTO vendor_proxy_bindings(vendor_id,proxy_id) VALUES({owner},{PROXY});
        SELECT setval('accounts_id_seq',{ACCOUNT},false)""")
    status,body=api(app,"POST",BASE.rstrip("/"),tokens["owner"],{"name":"edit-ledger-account","platform":"anthropic","type":"apikey",
        "credentials":{"api_key":"INERT-EDIT-KEY","base_url":"https://example.invalid/vendor-edit","model_mapping":{"small":"stable"}},
        "extra":{"base_rpm":8,"max_sessions":3},"group_ids":[GROUP],"proxy_id":PROXY,"concurrency":2,"priority":4,"load_factor":5,"rate_multiplier":1.25})
    assert status==201 and body["data"]["id"]==ACCOUNT,(status,body)
    admin=int(g.sql(app,"SELECT id FROM users WHERE email='operator@example.test'"))
    g.sql(app,f"""INSERT INTO api_keys(id,user_id,key,name,status) VALUES({KEY},{admin},'INERT-HISTORICAL-EDIT-LEDGER','edit ledger','active');
        INSERT INTO usage_logs(user_id,api_key_id,account_id,model,request_id,total_cost,account_stats_cost,account_rate_multiplier,output_tokens,created_at)
        VALUES({admin},{KEY},{ACCOUNT},'local-accounting','edit-historic-cost',4,5,1.25,12,'2024-03-04')""")
    result={}
    def step(label, fields, role="owner", target=ACCOUNT, policy=None):
        prev=snapshot(app)
        old={}
        for key,val in (policy or {}).items():
            assert key in ("max_priority","max_concurrency_per_account","can_update_credentials","can_create_accounts","can_view_account_stats","require_account_approval")
            old[key]=g.sql(app,f"SELECT {key}::text FROM vendor_self_service_policies WHERE vendor_id={owner}")
            assert old[key].isdecimal() or old[key] in ("true","false")
            g.sql(app,f"UPDATE vendor_self_service_policies SET {key}={val} WHERE vendor_id={owner}")
        try:
            reply=list(api(app,"PUT",BASE+str(target),tokens[role],fields))
            now=snapshot(app)
            data={"reply":reply,"row":now,"unchanged":prev==now,"updated_time_preserved":prev["account"]["updated_at"]==now["account"]["updated_at"]}
            if reply[0]==200:
                data["subsequent_read"]=list(api(app,"GET",BASE+str(ACCOUNT),tokens["owner"]))
            result[label]=normalize(data,start,timestamp(app))
        finally:
            for key,val in old.items():
                g.sql(app,f"UPDATE vendor_self_service_policies SET {key}={val} WHERE vendor_id={owner}")

    step("anonymous",{"notes":"test"},"anonymous")
    step("member",{"notes":"test"},"member")
    step("admin",{"notes":"test"},"admin")
    step("other-vendor",{"notes":"test"},"peer")
    step("unknown",{"notes":"test"},target=901190)
    step("invalid-path",{},target="invalid")
    step("zero-path",{},target=0)
    step("empty",{})
    step("notes",{"notes":"  monthly reconciliation  "})
    step("name",{"name":"  edited supplier account  "})
    step("name-empty",{"name":""})
    step("name-blank",{"name":"   "})
    step("name-null",{"name":None})
    step("notes-null",{"notes":None})
    step("notes-empty",{"notes":""})
    step("schedule",{"concurrency":7,"priority":12})
    step("schedule-zeros",{"concurrency":0,"priority":0})
    step("capped",{"concurrency":17,"priority":11},policy={"max_priority":3,"max_concurrency_per_account":5})
    step("negative-concurrency",{"concurrency":-1})
    step("negative-priority",{"priority":-1})
    step("numeric",{"rate_multiplier":0.75,"load_factor":4,"expires_at":1970000000,"auto_pause_on_expired":False})
    step("zero-rate",{"rate_multiplier":0})
    step("null-numbers",{"rate_multiplier":None,"load_factor":None,"expires_at":None,"auto_pause_on_expired":None})
    step("zero-clear",{"expires_at":0,"load_factor":0,"auto_pause_on_expired":True})
    step("invalid-rate",{"notes":"invalid update","rate_multiplier":-1})
    step("large-rate",{"rate_multiplier":1000001})
    step("invalid-load",{"load_factor":-2})
    step("large-load",{"load_factor":10001})
    step("invalid-expiry",{"expires_at":-1})
    step("grants",{"group_ids":[GROUP+1,GROUP,GROUP+1,0]})
    step("unknown-group",{"notes":"unassigned","group_ids":[GROUP+2]})
    step("null-groups",{"group_ids":None})
    step("clear-groups",{"group_ids":[]})
    step("restore-groups",{"group_ids":[GROUP]})
    step("null-proxy",{"proxy_id":None})
    step("local-proxy",{"proxy_id":PROXY})
    step("missing-proxy",{"proxy_id":901191})
    step("clear-proxy",{"proxy_id":0})
    step("extra",{"extra":{"base_rpm":11,"window_cost_limit":3.75}})
    step("merge-extra",{"extra":{"max_sessions":5}})
    step("empty-extra",{"extra":{}})
    step("null-extra",{"extra":None})
    step("extra-null-value",{"extra":{"base_rpm":None}})
    step("bad-extra",{"extra":{"base_rpm":"invalid"}})
    step("extra-unknown",{"extra":{"accounting_label":"fixture"}})
    step("config",{"credential_settings":{"base_url":"https://example.invalid/billing","model_mapping":{"small":"ledger-v2"}}})
    step("config-empty",{"credential_settings":{}})
    step("config-null",{"credential_settings":None})
    step("config-unknown",{"credential_settings":{"fixture_ledger_label":"test"}})
    step("ordinary-edit-with-create-off",{"notes":"authorized editor"},policy={"can_create_accounts":"false"})
    step("ordinary-edit-with-config-off",{"notes":"billing metadata"},policy={"can_update_credentials":"false"})
    step("read-stats-off",{"notes":"ledger edit"},policy={"can_view_account_stats":"false"})
    step("ordered-groups",{"group_ids":[GROUP+1,GROUP]})
    step("repeated-groups",{"group_ids":[GROUP,GROUP]})
    step("group-negative",{"group_ids":[-1]})
    step("proxy-negative",{"proxy_id":-1})
    step("rate-precision",{"rate_multiplier":0.333333})
    step("config-url-null",{"credential_settings":{"base_url":None}})
    step("config-mapping-null",{"credential_settings":{"model_mapping":None}})
    step("config-new-mapping",{"credential_settings":{"model_mapping":{"larger":"local-billing"}}})
    step("extra-queue",{"extra":{"user_msg_queue_enabled":True,"user_msg_queue_mode":"fifo","rpm_strategy":"tiered"}})
    step("extra-managed",{"extra":{"upstream_billing_rate_sync_enabled":False}})
    step("rate-sync-disable",{"upstream_billing_rate_sync_enabled":False})
    step("group-sync-disable",{"upstream_billing_group_sync_enabled":False})
    step("probe-disable",{"upstream_billing_probe_enabled":False})
    step("template-empty",{"cc_template_id":0})
    step("template-null",{"cc_template_id":None})
    step("template-not-assigned",{"cc_template_id":901199})
    step("blank-note",{"notes":"   "})
    step("final-name",{"name":"ledger and audit"})
    before=snapshot(app)
    parallel=g.call("fixture-vendor-edit-together",app)
    assert not parallel.get("Error"),parallel.get("Error")
    after=snapshot(app)
    result["parallel-notes"]={"statuses":parallel["Body"],"row":normalize(after,start,timestamp(app)),
        "new_audits":after["audit_count"]-before["audit_count"]}
    return result


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("output",type=Path)
    parser.add_argument("--baseline",action="store_true")
    args=parser.parse_args()
    pair={app:run(app) for app in ("vreference","latest")}
    args.output.write_text(json.dumps(pair,sort_keys=True)+"\n")
    diffs=[k for k,v in pair["vreference"].items() if pair["latest"][k]!=v]
    print(len(pair["latest"]),"cases,",len(diffs),"different",diffs)
    if not args.baseline:
        assert diffs==["repeated-groups"],diffs
        original,restored=(pair[k]["repeated-groups"] for k in ("vreference","latest"))
        assert {k for k in original if original[k]!=restored[k]}=={"unchanged","updated_time_preserved"}
        assert original["reply"][0]==500 and not original["updated_time_preserved"] and restored["unchanged"]
