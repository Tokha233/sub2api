"""Inventory remaining list response differences, recording only field names."""
import json,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"payment-return-lab"))
from checkout_fixture import api
import guest_client as g

def sample(app, lite):
    code,payload=api(app,"GET",f"/api/v1/admin/accounts?lite={lite}&sort=id&direction=asc",g.login(app))
    assert code==200
    return {r["id"]:r for r in payload["data"]["items"]}

def compare(lite):
    a=sample("vreference",lite); b=sample("latest",lite)
    assert a.keys()==b.keys()
    missing,additional,different=set(),set(),set()
    for id_,x in a.items():
        y=b[id_]
        missing.update(x.keys()-y.keys());additional.update(y.keys()-x.keys())
        different.update(k for k in x.keys() & y.keys() if x[k]!=y[k])
    # The two services create their own test records at different times. No account values are retained.
    return {"original_only_fields":sorted(missing),"restored_only_fields":sorted(additional),
            "common_fields_with_different_values":sorted(different)}
if __name__=="__main__":
    Path(sys.argv[1]).write_text(json.dumps({"full":compare(0),"compact":compare(1)},indent=2)+"\n")
