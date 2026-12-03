"""Check ordinary Chat stream endings and their resulting ledger rows in both local services."""
from decimal import Decimal
from pathlib import Path
import json
import sys
import time

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "payment-return-lab"))
from checkout_fixture import encode
import guest_client as g

BASE = 855130
MODEL = "gpt-4o"
USAGE = {"input_tokens": 11, "output_tokens": 4, "total_tokens": 15,
         "input_tokens_details": {"cached_tokens": 2}}


def seed(app, port, num):
    assert g.sql(app, "select current_database()") == "app_" + app
    key = f"sk-local-only-stream-{num}"
    g.sql(app, f"""BEGIN;
        INSERT INTO users(id,email,password_hash,username,balance,concurrency,status,role)
        VALUES({num},'stream-{num}@example.test','inert','Stream',500,8,'active','user');
        INSERT INTO groups(id,name,platform,status,rate_multiplier,is_exclusive,rpm_limit)
        VALUES({num},'local stream {num}','openai','active',1,false,0);
        INSERT INTO api_keys(id,user_id,key,name,group_id,status) VALUES({num},{num},'{key}','local',{num},'active');
        INSERT INTO accounts(id,name,platform,type,status,schedulable,credentials,concurrency)
        VALUES({num},'local text stream {num}','openai','apikey','active',true,jsonb_build_object(
            'base_url','https://billing-fixture.test:{port}','api_key','inert-stream-fixture'),4);
        INSERT INTO account_groups(account_id,group_id) VALUES({num},{num}); COMMIT""")
    return key


def frame(kind, **fields):
    return "event: " + kind + "\ndata: " + encode({"type": kind, **fields}) + "\n\n"


def events(ending):
    basic = {"id": "resp_local_fixture", "object": "response", "created_at": 123, "model": MODEL, "output": []}
    result = frame("response.created", response={**basic, "status": "in_progress"})
    for chunk in ("Colour ", "blue."):
        result += frame("response.output_text.delta", delta=chunk)
    if ending != "eof":
        status = "completed" if ending == "completed" else "incomplete"
        response = {**basic, "status": status, "usage": USAGE}
        if status == "incomplete":
            response["incomplete_details"] = {"reason": ending}
        result += frame("response." + status, response=response)
    return result


def receipt(app, num):
    fields = """input_tokens,output_tokens,cache_read_tokens,total_cost::text,actual_cost::text,
        cache_read_cost::text,inbound_endpoint,upstream_endpoint"""
    for _ in range(120):
        raw = g.sql(app, f"SELECT row_to_json(ledger) FROM (SELECT {fields} FROM usage_logs WHERE user_id={num}) ledger")
        if raw:
            row = json.loads(raw)
            balance = Decimal(g.sql(app, f"SELECT balance FROM users WHERE id={num}"))
            if Decimal(500) - balance == Decimal(row["actual_cost"]):
                return {**row, "balance": str(balance)}
        time.sleep(0.05)
    raise AssertionError(f"ledger not settled: {app}/{num}")


def observe(app, port, num, ending, include):
    key = seed(app, port, num)
    fixture = {"Media": "text/event-stream", "Status": 200, "Body": events(ending)}
    assert not g.call("usage-sample", app, Payload=encode(fixture)).get("Error")
    payload = {"model": MODEL, "messages": [{"role": "user", "content": "Name a colour."}], "stream": True,
               "stream_options": {"include_usage": include}}
    before = g.call("usage-sample-stats", app)["Body"]["calls"]
    r = g.call("http", app, Path="/v1/chat/completions", Method="POST", Token=key, Payload=encode(payload))
    assert not r.get("Error") and r["Status"] == 200
    stats = g.call("usage-sample-stats", app)["Body"]
    stats["calls"] -= before
    assert stats == {"calls": 1, "last_path": "/v1/responses"}, stats
    frames, ids, created = [], [], []
    for line in r["Text"].splitlines():
        if not line.startswith("data: "):
            continue
        value = line[6:]
        if value == "[DONE]":
            frames.append(value)
            continue
        chunk = json.loads(value)
        if chunk.get("object") == "chat.completion.chunk":
            ids.append(chunk.pop("id"))
            created.append(chunk.pop("created"))
        frames.append(chunk)
    assert ids and all(isinstance(x, str) and x for x in ids) and len(set(ids)) == 1
    assert all(isinstance(x, int) and x > 0 for x in created) and len(set(created)) == 1
    choices = [v["choices"][0] for v in frames if isinstance(v, dict) and v.get("choices")]
    assert choices[0]["delta"] == {"role": "assistant"}
    assert [c["delta"]["content"] for c in choices[1:3]] == ["Colour ", "blue."]
    usage_chunks = [v["usage"] for v in frames if isinstance(v, dict) and "usage" in v]
    row = receipt(app, num)
    assert row["inbound_endpoint"] == "/v1/chat/completions" and row["upstream_endpoint"] == "/v1/responses"
    if ending == "eof":
        assert frames[-1].get("error", {}).get("type") == "upstream_error" and "[DONE]" not in frames
        expected = (0, 0, 0, Decimal(0))
    else:
        assert frames[-1] == "[DONE]"
        assert choices[-1]["finish_reason"] == {"completed": "stop", "max_output_tokens": "length",
                                                "content_filter": "content_filter"}[ending]
        expected = (9, 4, 2, Decimal("0.000065"))
    assert len(usage_chunks) == int(ending != "eof")
    if usage_chunks:
        assert usage_chunks[0] == {"prompt_tokens": 11, "completion_tokens": 4, "total_tokens": 15,
                                   "prompt_tokens_details": {"cached_tokens": 2}}
    assert (row["input_tokens"], row["output_tokens"], row["cache_read_tokens"], Decimal(row["actual_cost"])) == expected
    return {"status": r["Status"], "upstream": stats, "frames": frames, "receipt": row}


if __name__ == "__main__":
    results = {}
    for n, ending in enumerate(("completed", "max_output_tokens", "content_filter", "eof")):
        for include in (False, True):
            label = f"{ending}/include_usage={include}"
            pair = {app: observe(app, port, BASE + 2*n + int(include), ending, include)
                    for app, port in (("vreference",18091),("latest",18092))}
            results[label] = pair
            assert pair["latest"] == pair["vreference"], label
    Path(sys.argv[1]).write_text(json.dumps(results, indent=2, sort_keys=True) + "\n")
