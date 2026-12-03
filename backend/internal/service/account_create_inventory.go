package service

import (
	"context"
	"encoding/json"

	infraerrors "github.com/Wei-Shaw/sub2api/internal/pkg/errors"
)

type AccountCreateOptions struct {
	VendorID             *int64
	OverwriteExisting    bool
	ReplaceOutboundProxy bool
}

type AccountInventoryWriter interface {
	CreateInventoryAccount(context.Context, *Account, []int64, AccountCreateOptions) error
}

type ExistingAccountReference struct {
	ID      int64  `json:"id"`
	Name    string `json:"name"`
	ProxyID *int64 `json:"proxy_id"`
}

func NewAccountCreateConflict(existing *ExistingAccountReference, mode string) error {
	conflict := infraerrors.Conflict("account_already_exists", "account already exists")
	if existing == nil {
		return conflict.WithMetadata(map[string]string{"overwrite_allowed": "false"})
	}
	raw, err := json.Marshal(existing)
	if err != nil {
		return err
	}
	return conflict.WithMetadata(map[string]string{"existing": string(raw), "overwrite_allowed": "true", "replace_mode": mode})
}

type AccountCreateConflictResponse struct {
	Error            string                    `json:"error"`
	Message          string                    `json:"message"`
	OverwriteAllowed bool                      `json:"overwrite_allowed"`
	Existing         *ExistingAccountReference `json:"existing,omitempty"`
	ReplaceMode      string                    `json:"replace_mode,omitempty"`
}

func AccountCreateConflictDetails(err error) (*AccountCreateConflictResponse, bool) {
	if err == nil {
		return nil, false
	}
	problem := infraerrors.FromError(err)
	if problem.Reason != "account_already_exists" {
		return nil, false
	}
	body := &AccountCreateConflictResponse{Error: problem.Reason, Message: problem.Message}
	if problem.Metadata["overwrite_allowed"] == "true" {
		var existing ExistingAccountReference
		if json.Unmarshal([]byte(problem.Metadata["existing"]), &existing) == nil {
			body.OverwriteAllowed = true
			body.Existing = &existing
			body.ReplaceMode = problem.Metadata["replace_mode"]
		}
	}
	return body, true
}
