package service

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

type RequestBudgetError struct {
	EstimatedInputTokens int
	Limit                int
}

func (e *RequestBudgetError) Error() string {
	if e == nil {
		return "request exceeds account input-token budget"
	}
	return fmt.Sprintf("request input-token estimate %d exceeds account budget %d", e.EstimatedInputTokens, e.Limit)
}

func SetupTokenRequestBudgetLimit(account *Account) int {
	if account == nil || account.Platform != PlatformAnthropic || account.Type != AccountTypeSetupToken {
		return 0
	}
	if limit := parseExtraInt(account.Extra["setup_token_max_input_tokens"]); limit > 0 {
		return limit
	}
	return 250000
}

func EnforceSetupTokenRequestBudget(c *gin.Context, account *Account, p *ParsedRequest) error {
	limit := SetupTokenRequestBudgetLimit(account)
	if limit == 0 || p == nil {
		return nil
	}
	size := p.Body.Len()
	estimate := size / 4
	if size%4 != 0 {
		estimate++
	}
	if estimate <= limit {
		return nil
	}
	err := &RequestBudgetError{EstimatedInputTokens: estimate, Limit: limit}
	if c == nil {
		return err
	}
	MarkOpsClientBusinessLimited(c, "local_policy_denied")
	const message = "Request exceeds the setup-token input context budget; reduce the conversation size or use a dedicated account"
	const kind = "invalid_request_error"
	body := gin.H{"error": gin.H{"type": kind, "message": message}}
	switch p.protocol {
	case "responses":
		body["error"] = gin.H{"code": kind, "message": message}
	case "chat_completions":
	default:
		body["type"] = "error"
	}
	c.JSON(http.StatusRequestEntityTooLarge, body)
	MarkResponseCommitted(c)
	return err
}
