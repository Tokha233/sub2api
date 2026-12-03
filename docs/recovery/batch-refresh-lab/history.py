"""Measure terminal-history retention on a disposable process using only missing fixture IDs."""
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "payment-return-lab"))
from checkout_fixture import api
import guest_client as g

def check(app):
    assert g.sql(app, "SELECT current_database()") == "app_"+app
    assert not g.call("stop", app).get("Error") and not g.call("spawn", app).get("Error")
    for _ in range(150):
        if g.call("http", app, Method="GET", Path="/health").get("Status") == 200:
            break
        time.sleep(0.15)
    token = g.login(app)
    path = "/api/v1/admin/accounts/batch-refresh"
    def submit():
        status, body = api(app, "POST", path+"?async=true", token, {"account_ids": [902003]})
        assert status == 202
        return body["data"]["run_id"]
    def retained(ids):
        found = 0
        for id_ in ids:
            code, body = api(app, "GET", path+"/"+id_, token)
            if code == 200:
                assert body["data"]["run_id"] == id_ and body["data"]["failed"] == 1
                found += 1
            else:
                assert code == 404 and body["message"] == "Batch refresh run not found"
        return found
    ids = [submit() for _ in range(1001)]
    before = retained(ids)
    ids.append(submit())
    after = retained(ids)
    assert len(set(ids)) == len(ids)
    return {"retained_after_1001": before, "retained_after_1002": after}

if __name__ == "__main__":
    result = {app: check(app) for app in sys.argv[2:]}
    Path(sys.argv[1]).write_text(json.dumps(result, indent=2)+"\n")
    assert all(v == {"retained_after_1001": 1001, "retained_after_1002": 1001} for v in result.values()), result
