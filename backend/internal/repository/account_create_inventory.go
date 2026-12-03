package repository

import (
	"context"
	"strings"

	dbent "github.com/Wei-Shaw/sub2api/ent"
	dbaccount "github.com/Wei-Shaw/sub2api/ent/account"
	dbaccountgroup "github.com/Wei-Shaw/sub2api/ent/accountgroup"
	"github.com/Wei-Shaw/sub2api/ent/schema/mixins"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

// CreateInventoryAccount commits the account row, vendor binding, group changes
// and scheduler notification together. The caller may already own the transaction.
func (r *accountRepository) CreateInventoryAccount(ctx context.Context, account *service.Account, groups []int64, options service.AccountCreateOptions) error {
	return r.createInventoryAccount(ctx, account, groups, options, nil)
}

func (r *accountRepository) createInventoryAccount(ctx context.Context, account *service.Account, groups []int64, options service.AccountCreateOptions, vendor *vendorInventoryWritePolicy) error {
	tx := dbent.TxFromContext(ctx)
	ownTx := tx == nil
	if ownTx {
		var err error
		tx, err = r.client.Tx(ctx)
		if err != nil {
			return err
		}
		defer func() { _ = tx.Rollback() }()
		ctx = dbent.NewTxContext(ctx, tx)
	}
	scoped := r.accountTransactionScope(ctx)
	updated := *account
	if err := scoped.writeInventoryAccount(ctx, &updated, groups, options, vendor); err != nil {
		return err
	}
	if updated.Overwritten {
		service.AfterAccountCommit(ctx, func(committed context.Context) {
			r.syncSchedulerAccountSnapshot(committed, updated.ID)
		})
	}
	if ownTx {
		if err := tx.Commit(); err != nil {
			return err
		}
	}
	*account = updated
	return nil
}

func (r *accountRepository) writeInventoryAccount(ctx context.Context, a *service.Account, groups []int64, options service.AccountCreateOptions, vendor *vendorInventoryWritePolicy) error {
	if vendor != nil && vendor.capacityErr != nil && !options.OverwriteExisting {
		return vendor.capacityErr
	}
	var existing *dbent.Account
	if a.Type == service.AccountTypeAPIKey {
		// Different names can still refer to the same API key at the same base URL.
		// Lock that namespace before taking the snapshot, including when no row exists.
		endpoint := inventoryBaseURL(a)
		unlock, err := lockRepositoryScopedKeys(ctx, r.client, r.sql, "account-create:"+a.Platform+":apikey:"+endpoint)
		if err != nil {
			return err
		}
		defer unlock()
		existing, err = r.findInventoryAPIKey(ctx, a, endpoint)
		if err != nil {
			return err
		}
	}
	var oldGroups []int64
	if existing != nil {
		if options.VendorID != nil {
			owned, err := r.vendorOwnsCreateTarget(ctx, existing.ID, *options.VendorID)
			if err != nil {
				return err
			}
			if !owned {
				return service.NewAccountCreateConflict(nil, "")
			}
		}
		mode := "restore"
		if existing.DeletedAt != nil && (existing.CreatedBy == nil || a.CreatedBy == nil || *existing.CreatedBy != *a.CreatedBy) {
			mode = "new_account"
		}
		if !options.OverwriteExisting {
			return service.NewAccountCreateConflict(&service.ExistingAccountReference{ID: existing.ID, Name: existing.Name, ProxyID: existing.ProxyID}, mode)
		}
		// A matching vendor may revive its own archive. An administrator creating
		// from another creator's archive gets a fresh row and leaves its ledger intact.
		if mode == "new_account" && options.VendorID == nil {
			existing = nil
		}
	}
	if vendor != nil {
		if vendor.capacityErr != nil && (existing == nil || existing.DeletedAt != nil) {
			return vendor.capacityErr
		}
		if existing != nil {
			if err := vendor.preserveReview(ctx, r.sql, existing, a); err != nil {
				return err
			}
		}
	}
	if err := lockLiveGroups(ctx, r.sql, groups); err != nil {
		return err
	}
	if existing != nil {
		var err error
		oldGroups, err = r.loadAccountGroupIDs(ctx, existing.ID)
		if err != nil {
			return err
		}
		if err := r.overwriteInventoryAccount(ctx, existing, a, options.ReplaceOutboundProxy); err != nil {
			return err
		}
	} else if err := createAccountRecord(ctx, r.client, a); err != nil {
		return err
	}
	if options.VendorID != nil && (existing == nil || vendor == nil) {
		if err := r.SetAccountVendor(ctx, a.ID, *options.VendorID); err != nil {
			return err
		}
	}
	if existing != nil {
		if _, err := r.client.AccountGroup.Delete().Where(dbaccountgroup.AccountIDEQ(a.ID)).Exec(ctx); err != nil {
			return err
		}
	}
	a.GroupIDs = groups
	a.AccountGroups = make([]service.AccountGroup, len(groups))
	if len(groups) > 0 {
		builders := make([]*dbent.AccountGroupCreate, len(groups))
		for i, id := range groups {
			a.AccountGroups[i] = service.AccountGroup{AccountID: a.ID, GroupID: id, Priority: i + 1}
			builders[i] = r.client.AccountGroup.Create().SetAccountID(a.ID).SetGroupID(id).SetPriority(i + 1)
		}
		if _, err := r.client.AccountGroup.CreateBulk(builders...).Save(ctx); err != nil {
			return err
		}
	}
	return enqueueSchedulerOutbox(ctx, r.sql, service.SchedulerOutboxEventAccountChanged, &a.ID, nil, buildSchedulerGroupPayload(mergeGroupIDs(oldGroups, groups)))
}

func inventoryBaseURL(a *service.Account) string {
	return strings.TrimRight(strings.TrimSpace(a.GetCredential("base_url")), "/")
}

func (r *accountRepository) findInventoryAPIKey(ctx context.Context, a *service.Account, endpoint string) (*dbent.Account, error) {
	// Stable row-lock order also covers existing rows being edited or archived.
	candidates, err := r.client.Account.Query().Where(dbaccount.PlatformEQ(a.Platform), dbaccount.TypeEQ(a.Type)).
		Order(dbent.Asc(dbaccount.FieldID)).ForUpdate().
		Select(dbaccount.FieldID, dbaccount.FieldDeletedAt, dbaccount.FieldCreatedBy, dbaccount.FieldName, dbaccount.FieldCredentials, dbaccount.FieldProxyID, dbaccount.FieldStatus, dbaccount.FieldSchedulable).
		All(mixins.SkipSoftDelete(ctx))
	if err != nil {
		return nil, err
	}
	name, key := strings.TrimSpace(a.Name), strings.TrimSpace(a.GetCredential("api_key"))
	var archived *dbent.Account
	for _, candidate := range candidates {
		other := service.Account{Credentials: candidate.Credentials}
		if inventoryBaseURL(&other) != endpoint {
			continue
		}
		if !(name != "" && strings.EqualFold(name, strings.TrimSpace(candidate.Name))) &&
			!(key != "" && key == strings.TrimSpace(other.GetCredential("api_key"))) {
			continue
		}
		if candidate.DeletedAt == nil {
			return candidate, nil
		}
		if archived == nil {
			archived = candidate
		}
	}
	return archived, nil
}

func (r *accountRepository) vendorOwnsCreateTarget(ctx context.Context, accountID, vendorID int64) (bool, error) {
	rows, err := r.sql.QueryContext(ctx, "SELECT vendor_id FROM vendor_account_bindings WHERE account_id=$1 FOR UPDATE", accountID)
	if err != nil {
		return false, err
	}
	defer rows.Close()
	if !rows.Next() {
		return false, rows.Err()
	}
	var owner int64
	if err := rows.Scan(&owner); err != nil {
		return false, err
	}
	return owner == vendorID, rows.Err()
}

func (r *accountRepository) overwriteInventoryAccount(ctx context.Context, previous *dbent.Account, a *service.Account, replaceProxy bool) error {
	write := r.client.Account.UpdateOneID(previous.ID).
		SetName(a.Name).SetPlatform(a.Platform).SetType(a.Type).
		SetCredentials(normalizeJSONMap(a.Credentials)).SetExtra(normalizeJSONMap(a.Extra)).
		SetPriority(a.Priority).SetConcurrency(a.Concurrency).SetRateMultiplier(a.BillingRateMultiplier()).
		SetStatus(a.Status).SetSchedulable(a.Schedulable).SetAutoPauseOnExpired(a.AutoPauseOnExpired).
		SetQuotaDimension(dbaccount.QuotaDimension(a.QuotaDimensionOrDefault())).
		ClearDeletedAt().ClearErrorMessage().ClearLastUsedAt().ClearRateLimitedAt().ClearRateLimitResetAt().
		ClearOverloadUntil().ClearTempUnschedulableUntil().ClearTempUnschedulableReason().
		ClearSessionWindowStart().ClearSessionWindowEnd().ClearSessionWindowStatus().ClearProxyFallbackOriginID().
		ClearParentAccountID().ClearCcTemplateID()
	if a.Notes == nil {
		write.ClearNotes()
	} else {
		write.SetNotes(*a.Notes)
	}
	if a.LoadFactor == nil {
		write.ClearLoadFactor()
	} else {
		write.SetLoadFactor(*a.LoadFactor)
	}
	if a.ExpiresAt == nil {
		write.ClearExpiresAt()
	} else {
		write.SetExpiresAt(*a.ExpiresAt)
	}
	if replaceProxy {
		if a.ProxyID == nil {
			write.ClearProxyID()
		} else {
			write.SetProxyID(*a.ProxyID)
		}
	}
	if previous.CreatedBy == nil {
		write.SetNillableCreatedBy(a.CreatedBy)
	}
	saved, err := write.Save(mixins.SkipSoftDelete(ctx))
	if err != nil {
		return translatePersistenceError(err, service.ErrAccountNotFound, nil)
	}
	*a = *accountEntityToService(saved)
	a.Overwritten = true
	a.RestoredFromArchive = previous.DeletedAt != nil
	return nil
}
