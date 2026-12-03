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
