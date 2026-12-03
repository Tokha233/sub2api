"""Compare complete admin account read responses in two isolated databases."""
import argparse
import json
import sys
import time
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "account-directory-lab"))
from fixture import ACCOUNT, FIRST, GROUP, KEY, api, g, prepare

BASE = "/api/v1/admin/accounts"
START = 858100
PAST = "2020-01-01T12:00:00Z"
EARLY = "2032-04-05T06:07:08Z"
LATE = "2033-04-05T06:07:08Z"
END = "2034-04-05T06:07:08Z"


def records():
    samples = []
    def add(label, **kw):
        samples.append(dict(id=START+len(samples), name="state-sample-"+label, **kw))
    def health(**kw):
        return {"account_health": kw}
    def quota(a=100, b=100, first=EARLY, second=LATE):
        return {"codex_5h_used_percent": a, "codex_5h_reset_at": first,
                "codex_7d_used_percent": b, "codex_7d_reset_at": second}
    for status in ("active", "error", "disabled", "inactive"):
        for sched in (True, False):
            for future in (True, False):
                add(f"{status}-{int(sched)}-{int(future)}", status=status, sched=sched,
                    error="   fixture observation   ", rate=EARLY if future else PAST)
    for i, kw in enumerate((
        {}, {"rate": EARLY}, {"overload": LATE}, {"temp": END, "reason": "operator note"},
        {"rate": EARLY, "overload": LATE, "temp": END}, {"rate": PAST, "overload": LATE, "temp": END},
        {"rate": PAST, "overload": PAST, "temp": END}, {"expires": PAST},
        {"extra": health(next_probe_at=EARLY)}, {"extra": health(next_probe_at=PAST)},
        {"extra": health(next_probe_at=LATE, failure_reason="  inspection  "), "rate": EARLY},
        {"extra": health(next_probe_at=EARLY, failure_reason="  inspection  ", consecutive_failures=4,
                         failure_score=9, recovery_attempts=3, manual_lock=True, state="manual_disabled")},
        {"extra": health(next_probe_at=EARLY, failure_reason="   "), "sched": False},
        {"extra": health(consecutive_failures=-2, recovery_attempts=-3, next_probe_at=PAST), "status": "error"},
        {"extra": health(failure_score=8, recovery_attempts=2, next_probe_at="invalid")},
        {"extra": {"account_health": "invalid"}},
        {"extra": {"overwritten": True, "restored_from_archive": True, "cc_template_id": 99}},
        {"ref": 1}, {"ref": 1, "extra": {"cc_template_id": 99}},
    )):
        add(f"observation-{i:02}", **kw)
    for i, (kind, platform, status, observation) in enumerate((
        ("oauth","openai","active",quota()), ("setup-token","openai","active",quota(first=LATE,second=EARLY)),
        ("oauth","openai","active",quota(second=EARLY)), ("oauth","openai","active",quota(a=99.99,b="100")),
        ("oauth","openai","active",quota(a="99.99",b=99)), ("oauth","openai","active",quota(a=" 100 ",b=0)),
        ("oauth","openai","active",quota(a=100,b=0,first=PAST)), ("oauth","openai","active",quota(a="invalid",b=100,second="bad")),
        ("apikey","openai","active",quota()), ("oauth","anthropic","active",quota()),
        ("oauth","openai","error",quota()), ("setup-token","openai","inactive",quota()),
        ("setup-token","openai","active",{**quota(),**health(next_probe_at=END)}),
        ("oauth","openai","active",quota(a="NaN",b=0)), ("oauth","openai","active",quota(a="+Inf",b=0)),
    )):
        add(f"accounting-{i:02}", kind=kind, platform=platform, status=status, extra=observation,
            overload=END if i in (0,9,12) else None)
    return samples


def seed(app, samples):
    tokens, _, _, admin = prepare(app)
    assert g.sql(app, "SELECT current_database()") == "app_"+app
    # Both releases already have a reference record with ID 1. The account row stores its ID only.
    assert g.sql(app, "SELECT count(*) FROM cc_disguise_templates WHERE id=1") == "1"
    values = json.dumps(samples, separators=(",",":"))
    assert "$samples$" not in values
    g.sql(app, f"""BEGIN;
        UPDATE groups SET created_at='2024-01-01',updated_at='2024-01-01' WHERE id={GROUP};
        DELETE FROM account_groups WHERE account_id BETWEEN {START} AND {START+len(samples)};
        DELETE FROM accounts WHERE id BETWEEN {START} AND {START+len(samples)};
        INSERT INTO accounts(id,name,platform,type,status,schedulable,error_message,rate_limit_reset_at,overload_until,
            temp_unschedulable_until,temp_unschedulable_reason,expires_at,extra,credentials,cc_template_id,created_by,created_at,updated_at)
        SELECT id,name,coalesce(platform,'openai'),coalesce(kind,'apikey'),coalesce(status,'active'),coalesce(sched,true),
            error,rate,overload,temp,reason,expires,coalesce(extra,'{{}}'),'{{}}',ref,CASE WHEN id%2=0 THEN {admin} END,
            '2024-02-03','2024-04-05'
        FROM jsonb_to_recordset($samples${values}$samples$::jsonb) AS x(id bigint,name text,platform text,kind text,status text,sched boolean,
            error text,rate timestamptz,overload timestamptz,temp timestamptz,reason text,expires timestamptz,extra jsonb,ref bigint);
        INSERT INTO account_groups(account_id,group_id,priority,created_at)
            SELECT id,{GROUP},1,'2024-02-04' FROM accounts WHERE id BETWEEN {START} AND {START+len(samples)-1} AND id%5=0;
        UPDATE accounts SET created_at='2025-01-01',updated_at='2025-01-01' WHERE id={ACCOUNT};
        UPDATE accounts SET rate_limit_reset_at='{EARLY}' WHERE id={FIRST+2};
        UPDATE account_groups SET created_at='2024-02-04' WHERE group_id={GROUP};
        COMMIT""")
    return tokens


def clock(app):
    return datetime.fromisoformat(g.sql(app, "SELECT clock_timestamp()"))


def check_countdown(data, record, start, end):
    h = data.get("health", {})
    if "cooldown_seconds" not in h:
        return
    reason = h["cooldown_reason"]
    extra = record.get("extra", {})
    deadline = {"rate_limit":record.get("rate"), "overload":record.get("overload"),
                "temporary_unschedulable":record.get("temp"),
                "quota_5h":extra.get("codex_5h_reset_at"), "quota_7d":extra.get("codex_7d_reset_at")}.get(reason)
    if deadline is None:
        deadline = extra["account_health"]["next_probe_at"]
    target = datetime.fromisoformat(deadline.replace("Z", "+00:00"))
    assert max(1,int((target-end).total_seconds())) <= h["cooldown_seconds"] <= max(1,int((target-start).total_seconds())), (record, h)
    h["cooldown_seconds"] = "<verified against "+deadline+">"


def run(app):
    samples = records()
    tokens = seed(app, samples)
    admin = tokens["admin"]
    result = {}
    for lite in (0,1):
        for runtime in (0,1):
            label = f"list/{lite}/{runtime}"
            url = BASE+f"?query=state-sample-&sort=id&direction=asc&page_size=100&lite={lite}&include_runtime={runtime}"
            status, body = api(app,"GET",url,admin)
            page = dict(body["data"])
            items = page.pop("items")
            assert status == 200 and [i["id"] for i in items] == [s["id"] for s in samples]
            result[label] = [status,{**body,"data":page},[i["id"] for i in items]]
            for data, rec in zip(items,samples):
                assert "cooldown_seconds" not in data.get("health", {})
                result[label+"/"+rec["name"]] = data
    for s in samples:
        begin = clock(app)
        c, body = api(app,"GET",BASE+"/"+str(s["id"]),admin)
        finish = clock(app)
        assert c == 200
        check_countdown(body["data"], s, begin, finish)
        result["detail/"+s["name"]] = [c,body]
    for lite in (0,1):
        # The first eight are the mixed-owner, grouped and billed records of the directory fixture.
        c, body = api(app, "GET", BASE+f"?sort=id&direction=asc&page_size=8&lite={lite}&include_runtime=1", admin)
        assert c == 200 and [x["id"] for x in body["data"]["items"]] == [ACCOUNT,*range(FIRST,FIRST+7)]
        result["directory/"+str(lite)] = [c,body]
    g.sql(app, "INSERT INTO accounts(id,name,platform,type,credentials,extra,created_at,updated_at) VALUES "
               "(731001,'state detail rpm','openai','apikey','{}','{}','2024-01-01','2024-01-01') ON CONFLICT DO NOTHING")
    try:
        while clock(app).second > 53:
            time.sleep(0.25)
        assert not g.call("dashboard-runtime-fixture", app).get("Error")
        g.sql(app, f"INSERT INTO usage_logs(user_id,api_key_id,account_id,request_id,model,created_at) "
                   f"SELECT 1,{KEY},731001,'state-rpm-'||i,'fixture',date_trunc('minute',now()) FROM generate_series(1,8) i")
        for label,action in (("cached",None),("unavailable","pool-clock-off"),("restored","pool-cache-restore")):
            if action:
                assert not g.call(action,app).get("Error")
            result["detail-rpm/"+label] = api(app,"GET",BASE+"/731001",admin)
    finally:
        assert not g.call("pool-cache-restore",app).get("Error")
        g.sql(app, "DELETE FROM usage_logs WHERE request_id LIKE 'state-rpm-%'; DELETE FROM accounts WHERE id=731001")
    for label, target in (("missing",START+len(samples)+50),("deleted",FIRST+7),("bad","bad")):
        result["detail/"+label] = api(app,"GET",BASE+"/"+str(target),admin)
    for role in ("anonymous","member","owner"):
        for label, path in (("detail", "/"+str(START)),("full","?lite=0"),("lite","?lite=1")):
            result["access/"+role+"/"+label] = api(app,"GET",BASE+path,tokens[role])
    return result


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("output", type=Path)
    p.add_argument("--baseline",action="store_true")
    args = p.parse_args()
    data = {a:run(a) for a in ("vreference","latest")}
    assert data["vreference"].keys() == data["latest"].keys()
    diff = [k for k in data["vreference"] if data["vreference"][k]!=data["latest"][k]]
    args.output.write_text(json.dumps(data,ensure_ascii=False,sort_keys=True)+"\n")
    print(len(records()), "records",len(data["vreference"]), "comparisons",len(diff),"different",diff[:4])
    if not args.baseline:
        assert not diff,diff
