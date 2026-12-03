"""Inert directory and accounting rows in the isolated comparison guest."""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "vendor-health-lab"))
from compare import setup, ACCOUNT
from checkout_fixture import api
import guest_client as g

FIRST = 857101
GROUP = 857190
KEY = 857191

def prepare(app):
    vendor, tokens = setup(app)
    peer = int(g.sql(app, "SELECT id FROM vendors WHERE username='peer'"))
    admin = int(g.sql(app, "SELECT id FROM users WHERE email='operator@example.test'"))
    assert g.sql(app, "SELECT current_database()") == "app_"+app
    g.sql(app, f"""BEGIN;
        UPDATE users SET username='directory-operator' WHERE id={admin};
        INSERT INTO groups(id,name) VALUES({GROUP},'directory fixture group') ON CONFLICT DO NOTHING;
        INSERT INTO api_keys(id,user_id,key,name,status) VALUES({KEY},{admin},'directory-inert-test-key','directory fixture','active') ON CONFLICT DO NOTHING;
        INSERT INTO accounts(id,name,status,schedulable,platform,type,credentials,extra,created_by,created_at,updated_at,priority,last_used_at)
        SELECT {FIRST}+i,(ARRAY['sable','fern','fern','brass','lake','larch','pine','soft-deleted'])[i+1],
          (ARRAY['active','active','active','error','disabled','active','active','active'])[i+1],i NOT IN (1,3,4),
          CASE WHEN i IN (3,4) THEN 'anthropic' ELSE 'openai' END,'apikey','{{}}',
          CASE WHEN i IN (0,4) THEN '{{"email":"inventory_label@example.test"}}'::jsonb ELSE '{{}}'::jsonb END,
          CASE WHEN i IN (1,2,3) THEN {admin} END, '2025-03-01'::timestamptz+(i/2)*interval '1 day',
          '2025-03-10'::timestamptz,10-i/2,CASE WHEN i%2=0 THEN '2025-03-02'::timestamptz+i*interval '1 hour' END
        FROM generate_series(0,7) i ON CONFLICT DO NOTHING;
        UPDATE accounts SET deleted_at='2025-04-01' WHERE id={FIRST+7};
        UPDATE accounts SET rate_limit_reset_at=now()+interval '45 minutes' WHERE id={FIRST+2};
        INSERT INTO account_groups(account_id,group_id,priority) VALUES({FIRST},{GROUP},1),({FIRST+2},{GROUP},2) ON CONFLICT DO NOTHING;
        INSERT INTO vendor_account_bindings(account_id,vendor_id) VALUES({FIRST},{vendor}),({FIRST+1},{peer}),({FIRST+3},{vendor}),({FIRST+4},{peer}) ON CONFLICT DO NOTHING;
        DELETE FROM usage_logs WHERE api_key_id={KEY};
        INSERT INTO usage_logs(user_id,api_key_id,account_id,model,request_id,total_cost,account_stats_cost,account_rate_multiplier,output_tokens,created_at)
        SELECT {admin},{KEY},{FIRST}+k,'fixture-model','inventory-fixture-'||i,c,base,rate,out,now()-age
        FROM (VALUES (1,0,4,2,1.5,1,interval '2 hours'),(2,0,8,6,2,0,interval '3 hours'),
          (3,1,3,NULL,2,1,interval '23 hours'),(4,1,4,1,3,2,interval '25 hours'),
          (5,2,7,2,1,0,interval '2 days'),(6,5,4,1,2,1,interval '1 hour')) v(i,k,c,base,rate,out,age);
        DELETE FROM ops_error_logs WHERE api_key_id={KEY};
        INSERT INTO ops_error_logs(user_id,api_key_id,account_id,error_phase,error_type,status_code,upstream_status_code,error_owner,created_at)
        SELECT {admin},{KEY},{FIRST}+k,'upstream','fixture_error',code,up,owner,now()-age
        FROM (VALUES (0,503,429,'platform',interval '4 hours'),(0,499,429,'platform',interval '3 hours'),
          (0,429,NULL,'client',interval '3 hours'),(2,500,NULL,'platform',interval '3 hours'),
          (3,429,NULL,'platform',interval '25 hours')) v(k,code,up,owner,age);
        COMMIT""")
    return tokens, vendor, peer, admin
