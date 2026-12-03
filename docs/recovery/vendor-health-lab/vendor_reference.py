"""Record the separate recover-state operation on the deployment for remaining source recovery."""
import json
import sys
from pathlib import Path
from compare import ACCOUNT, setup, snapshot
from checkout_fixture import api
import guest_client as g

app = "vreference"
owner, tokens = setup(app)
g.sql(app, f"UPDATE vendor_self_service_policies SET can_recover_account_state=true WHERE vendor_id={owner}")
rows = {}
for label, role, target, held, error, retired, code in [
    ("anonymous","anonymous",ACCOUNT,False,False,False,401), ("peer","peer",ACCOUNT,False,False,False,404),
    ("invalid","owner","bad",False,False,False,400), ("missing","owner",ACCOUNT+1,False,False,False,404),
    ("retired","owner",ACCOUNT,False,False,True,409), ("healthy","owner",ACCOUNT,False,False,False,200),
    ("manual","owner",ACCOUNT,True,True,False,200), ("local-error","owner",ACCOUNT,False,True,False,200),
]:
    health = json.dumps({"state": "suspect" if held or error else "healthy", "manual_lock": held})
    status = "error" if error else "active"
    review = "retired" if retired else "approved"
    g.sql(app, f"""UPDATE accounts SET status='{status}',schedulable=false,credentials='{{}}',
        overload_until=NULL,error_message='local maintenance',extra=jsonb_build_object('account_health','{health}'::jsonb)
        WHERE id={ACCOUNT}; UPDATE vendor_account_metadata SET review_status='{review}' WHERE account_id={ACCOUNT}""")
    before = snapshot(app)
    actual, body = api(app, "POST", f"/api/v1/vendor/accounts/{target}/recover-state", tokens[role], {})
    after = snapshot(app)
    assert code == actual, label
    assert after["audit"] - before["audit"] == int(code == 200), label
    audit = None
    if code == 200:
        assert "credentials" not in body["data"]
        raw = g.sql(app, f"""SELECT jsonb_build_object('action',action,'metadata',metadata)
            FROM vendor_audit_logs WHERE vendor_id={owner} AND resource_id={ACCOUNT} ORDER BY id DESC LIMIT 1""")
        audit = json.loads(raw)
        assert audit == {"action": "account.recover_state", "metadata": {
            "cleared_error": label == "local-error", "cleared_rate_limit": False}}, label
    row = after["account"]
    same = row == before["account"]
    assert same == (label != "local-error")
    rows[label] = {"status": code, "message": body.get("message"), "account_unchanged": same,
                   "account_status": row["status"], "schedulable": row["schedulable"],
                   "health": row["extra"]["account_health"]["state"], "audit": audit}
    if label == "local-error":
        assert row["status"] == "active" and row["schedulable"] and rows[label]["health"] == "probation"
Path(sys.argv[1]).write_text(json.dumps(rows, indent=2, sort_keys=True) + "\n")
