// This function runs inside the zero-NIC lab RPC program, alongside its psql
// and HTTP helpers. It targets a fixed synthetic account in the restored DB.
package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"strings"
	"time"
)

func compareConcurrentManualHold(q Request, r *Reply) error {
	if q.App != "latest" {
		return fmt.Errorf("requires the local recovery fixture")
	}
	payload, err := json.Marshal(map[string]string{"email": "operator@example.test", "password": os.Getenv("GUEST_FIXTURE_PASS")})
	if err != nil {
		return err
	}
	var auth Reply
	if err := perform(Request{Action: "http", App: q.App, Method: "POST", Path: "/api/v1/auth/login", Payload: string(payload)}, &auth); err != nil {
		return err
	}
	var login struct {
		Data struct {
			Token string `json:"access_token"`
		}
	}
	if auth.Status != 200 || json.Unmarshal(auth.Body, &login) != nil || login.Data.Token == "" {
		return fmt.Errorf("local operator login returned %d", auth.Status)
	}
	const db = "app_latest"
	const account = "855020"
	state, err := psql(db, "SELECT name FROM accounts WHERE id="+account)
	if err != nil || state != "manual hold fixture" {
		return fmt.Errorf("account fixture is missing")
	}
	_, err = psql(db, "UPDATE accounts SET status='active',schedulable=false,overload_until='2024-01-01',extra='{}' WHERE id="+account)
	if err != nil {
		return err
	}
	gate := exec.Command("psql", "-h", "127.0.0.1", "-XqAt", "-v", "ON_ERROR_STOP=1", "-U", "recovery", "-d", db)
	input, err := gate.StdinPipe()
	if err != nil {
		return err
	}
	out, err := gate.StdoutPipe()
	if err != nil {
		return err
	}
	if err := gate.Start(); err != nil {
		return err
	}
	defer func() { _ = input.Close(); _ = gate.Wait() }()
	_, err = fmt.Fprintln(input, `BEGIN; UPDATE accounts SET extra='{"account_health":{"manual_lock":true,"state":"suspect"}}',updated_at='2020-01-01' WHERE id=855020; SELECT 'held';`)
	if err != nil {
		return err
	}
	msg, err := bufio.NewReader(out).ReadString('\n')
	if err != nil || strings.TrimSpace(msg) != "held" {
		return fmt.Errorf("maintenance transaction did not acquire the row")
	}

	var reply Reply
	done := make(chan error, 1)
	go func() {
		done <- perform(Request{Action: "http", App: "latest", Method: "POST",
			Path: "/api/v1/admin/accounts/855020/recover-state", Token: login.Data.Token, Payload: "{}"}, &reply)
	}()
	waiting := false
	for n := 0; n < 100; n++ {
		v, err := psql(db, `SELECT EXISTS(SELECT 1 FROM pg_stat_activity WHERE datname=current_database() AND wait_event_type='Lock' AND query ILIKE '%FOR UPDATE%')`)
		if err != nil {
			return err
		}
		if v == "t" {
			waiting = true
			break
		}
		time.Sleep(15 * time.Millisecond)
	}
	if _, err = fmt.Fprintln(input, "COMMIT;"); err != nil {
		return err
	}
	if err = <-done; err != nil {
		return err
	}
	snapshot, err := psql(db, `SELECT (extra->'account_health'->>'manual_lock')::boolean,overload_until IS NOT NULL,schedulable,updated_at='2020-01-01' FROM accounts WHERE id=855020`)
	if err != nil {
		return err
	}
	r.Body, err = json.Marshal(map[string]any{"waited_for_row": waiting, "status": reply.Status, "state": snapshot})
	return err
}
