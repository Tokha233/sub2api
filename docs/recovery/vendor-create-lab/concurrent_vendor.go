// Compiled into the local no-NIC guest's RPC harness.
package main

import (
	"encoding/json"
	"fmt"
	"os"
	"sort"
	"sync"
)

func concurrentVendorInventoryCreate(q Request, r *Reply) error {
	if q.App != "latest" && q.App != "vreference" {
		return fmt.Errorf("requires a local fixture operator")
	}
	payload, err := json.Marshal(map[string]string{"email": "account-maintenance-peer@example.test", "password": os.Getenv("GUEST_FIXTURE_PASS")})
	if err != nil {
		return err
	}
	var auth Reply
	if err := perform(Request{Action: "http", App: q.App, Method: "POST", Path: "/api/v1/vendor/auth/login", Payload: string(payload)}, &auth); err != nil {
		return err
	}
	var login struct {
		Data struct {
			Token string `json:"access_token"`
		}
	}
	if auth.Status != 200 || json.Unmarshal(auth.Body, &login) != nil || login.Data.Token == "" {
		return fmt.Errorf("fixture login failed")
	}
	const n = 8
	start := make(chan struct{})
	var ready, done sync.WaitGroup
	ready.Add(n)
	done.Add(n)
	status := make([]int, n)
	errs := make([]error, n)
	for i := range status {
		go func(i int) {
			defer done.Done()
			ready.Done()
			<-start
			var res Reply
			errs[i] = perform(Request{
				Action: "http", App: q.App, Token: login.Data.Token, Method: "POST", Path: "/api/v1/vendor/accounts",
				Payload: fmt.Sprintf(`{"name":"vledger-together-%d","platform":"anthropic","type":"apikey","credentials":{"api_key":"INERT-LOCAL-TOGETHER-%d"}}`, i, i),
			}, &res)
			status[i] = res.Status
		}(i)
	}
	ready.Wait()
	close(start)
	done.Wait()
	for _, err := range errs {
		if err != nil {
			return err
		}
	}
	sort.Ints(status)
	r.Body, err = json.Marshal(status)
	return err
}
