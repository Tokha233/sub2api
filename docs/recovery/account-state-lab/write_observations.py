"""Record ordinary create outcomes for the separate account-write recovery comparison."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "payment-return-lab"))
from checkout_fixture import acknowledge_local_fixture, api
import guest_client as g


def observe(app):
    acknowledge_local_fixture(app)
    admin = g.login(app)
    name = "account-write-observation"
    assert g.sql(app, f"SELECT count(*) FROM accounts WHERE name='{name}'") == "0"
    rows = {}
    for label, overwrite in (("new",False), ("duplicate",False), ("overwrite",True), ("archived",True)):
        if label == "archived":
            g.sql(app, f"UPDATE accounts SET deleted_at='2024-02-03' WHERE name='{name}'")
        code, body = api(app, "POST", "/api/v1/admin/accounts", admin, {
            "name":name, "platform":"openai", "type":"apikey", "credentials":{},
            "notes":label, "overwrite_existing":overwrite,
        })
        item = body.get("data") or {}
        def fields(data):
            return {k:data[k] for k in ("id","created_by","overwritten","restored_from_archive") if k in data}
        row = {"status":code, "message":body.get("message"), "result":fields(item),
               "stored_and_live":g.sql(app, f"SELECT count(*),count(*) FILTER(WHERE deleted_at IS NULL) FROM accounts WHERE name='{name}'")}
        if "id" in item:
            c, read = api(app,"GET","/api/v1/admin/accounts/"+str(item["id"]),admin)
            assert c == 200
            row["subsequent_read"] = fields(read["data"])
        rows[label] = row
    return rows


if __name__ == "__main__":
    observations = {app:observe(app) for app in ("vreference","latest")}
    Path(sys.argv[1]).write_text(json.dumps(observations,indent=2)+"\n")
