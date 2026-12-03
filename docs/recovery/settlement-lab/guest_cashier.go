package main

import (
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/http"
	"regexp"
	"strconv"
	"sync"
)

type labReceipt struct {
	Refunds      []string `json:"refunds,omitempty"`
	RejectRefund bool     `json:"reject_refund,omitempty"`
	Order        string   `json:"order"`
	Money        string   `json:"money"`
	Paid         bool     `json:"paid"`
	Queries      int      `json:"queries"`
}
type labCashier struct {
	mu     sync.Mutex
	key    string
	base   string
	orders map[string]labReceipt
}

var cashiers = map[string]*labCashier{}
var labOrderPattern = regexp.MustCompile(`^[A-Za-z0-9_-]{1,100}$`)
var labAmountPattern = regexp.MustCompile(`^[0-9]+(\.[0-9]{1,2})?$`)

func (c *labCashier) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/api.php" || r.Method != http.MethodPost {
		http.NotFound(w, r)
		return
	}
	if err := r.ParseForm(); err != nil || r.FormValue("pid") != "test-merchant" || r.FormValue("key") != c.key {
		http.Error(w, "invalid fixture query", http.StatusBadRequest)
		return
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	order, ok := c.orders[r.FormValue("out_trade_no")]
	if !ok {
		http.Error(w, "unknown fixture order", http.StatusNotFound)
		return
	}
	if r.FormValue("act") == "refund" {
		amount := r.FormValue("money")
		charged, _ := strconv.ParseFloat(order.Money, 64)
		requested, err := strconv.ParseFloat(amount, 64)
		if err != nil || !labAmountPattern.MatchString(amount) || requested <= 0 || requested > charged || !order.Paid {
			http.Error(w, "invalid fixture refund", http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		if order.RejectRefund {
			_ = json.NewEncoder(w).Encode(map[string]any{"code": 0, "msg": "fixture merchant declined refund"})
			return
		}
		if len(order.Refunds) > 0 {
			http.Error(w, "refund already recorded", http.StatusConflict)
			return
		}
		order.Refunds = append(order.Refunds, amount)
		c.orders[order.Order] = order
		_ = json.NewEncoder(w).Encode(map[string]any{"code": 1, "msg": "fixture refund completed"})
		return
	}
	if r.FormValue("act") != "order" {
		http.Error(w, "unknown fixture operation", http.StatusBadRequest)
		return
	}
	order.Queries++
	c.orders[order.Order] = order
	status := 0
	if order.Paid {
		status = 1
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]any{"code": 1, "status": status, "money": order.Money, "out_trade_no": order.Order, "trade_no": "fixture-" + order.Order})
}

// Receipt transitions are controlled through the existing isolated guest RPC.
// The HTTP endpoint only reports previously registered fixture orders.
func fixtureCashier(q Request, r *Reply) error {
	if _, ok := apps[q.App]; !ok {
		return errors.New("unknown fixture application")
	}
	c := cashiers[q.App]
	if q.Action == "cashier-start" {
		if c == nil {
			var key [24]byte
			if _, err := rand.Read(key[:]); err != nil {
				return err
			}
			listener, err := net.Listen("tcp4", "127.0.0.1:0")
			if err != nil {
				return err
			}
			c = &labCashier{key: hex.EncodeToString(key[:]), base: "http://" + listener.Addr().String(), orders: map[string]labReceipt{}}
			cashiers[q.App] = c
			go http.Serve(listener, c)
		}
		r.Body, _ = json.Marshal(map[string]string{"base": c.base, "key": c.key})
		return nil
	}
	if c == nil {
		return errors.New("fixture cashier has not started")
	}
	var order labReceipt
	if err := json.Unmarshal([]byte(q.Payload), &order); err != nil {
		return err
	}
	if !labOrderPattern.MatchString(order.Order) {
		return errors.New("invalid fixture order")
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	old, exists := c.orders[order.Order]
	switch q.Action {
	case "cashier-receipt":
		if !labAmountPattern.MatchString(order.Money) || exists && (old.Money != order.Money || old.Paid && !order.Paid) {
			return errors.New("invalid fixture receipt transition")
		}
		order.Refunds = old.Refunds
		order.Queries = old.Queries
		c.orders[order.Order] = order
	case "cashier-stat":
		if !exists {
			return fmt.Errorf("unknown fixture receipt")
		}
		order = old
	default:
		return errors.New("unsupported fixture action")
	}
	r.Body, _ = json.Marshal(order)
	return nil
}
