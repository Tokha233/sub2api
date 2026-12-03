"""Local-only client for our zero-NIC recovery guest. Does not record fixture login tokens."""

import json
import os
import socket
from pathlib import Path

GUEST = Path(os.environ["SUB2_RECOVERY_GUEST"])


def call(action, app="", **fields):
    with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as s:
        s.settimeout(190)
        s.connect(str(GUEST / "control.sock"))
        with s.makefile("rwb") as f:
            f.write(
                (
                    json.dumps(
                        dict(Action=action, App=app, **fields), separators=(",", ":")
                    )
                    + "\n"
                ).encode()
            )
            f.flush()
            line = f.readline()
    return json.loads(line)


def sql(app, text):
    r = call("sql", app, SQL=text)
    if r.get("Error"):
        raise RuntimeError(r["Error"])
    return r["Text"]


def request(app, path, data=None, token=None, method=None):
    r = call(
        "http",
        app,
        Path=path,
        Payload=json.dumps(data) if data is not None else "",
        Token=token or "",
        Method=method or ("POST" if data is not None else "GET"),
    )
    return r.get("Status", 0), r.get("Body"), r.get("Error", "")


def login(app):
    code, resp, err = request(
        app,
        "/api/v1/auth/login",
        dict(
            email="operator@example.test",
            password=(GUEST / "synthetic-pass").read_text(),
        ),
    )
    if not isinstance(resp, dict) or code != 200:
        raise RuntimeError("local login failed " + str(code) + " " + str(err)[:80])
    return resp["data"]["access_token"]
