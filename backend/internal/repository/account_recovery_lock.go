package repository

import (
	"context"

	dbent "github.com/Wei-Shaw/sub2api/ent"
	"github.com/Wei-Shaw/sub2api/ent/account"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

// Lock the account before recovery reads its health. A concurrent manual hold
// and all recovery writes are serialized on the same row.
func (r *accountRepository) WithAccountRecoveryLock(ctx context.Context, id int64,
	apply func(context.Context) (bool, error), afterCommit func(context.Context)) error {
	tx := dbent.TxFromContext(ctx)
	ownsTx := tx == nil
	if ownsTx {
		var err error
		tx, err = r.client.Tx(ctx)
		if err != nil {
			return err
		}
		defer func() { _ = tx.Rollback() }()
	}
	txctx := dbent.NewTxContext(ctx, tx)
	_, err := tx.Client().Account.Query().Where(account.IDEQ(id), account.DeletedAtIsNil()).
		ForUpdate().OnlyID(txctx)
	if err != nil {
		return translatePersistenceError(err, service.ErrAccountNotFound, nil)
	}
	changed, err := apply(txctx)
	if err != nil {
		return err
	}
	if changed {
		tx.OnCommit(func(next dbent.Committer) dbent.Committer {
			return dbent.CommitFunc(func(commitCtx context.Context, committing *dbent.Tx) error {
				if err := next.Commit(commitCtx, committing); err != nil {
					return err
				}
				published := dbent.NewTxContext(ctx, nil)
				r.syncSchedulerAccountSnapshotDetached(published, id)
				afterCommit(published)
				return nil
			})
		})
	}
	if ownsTx {
		return tx.Commit()
	}
	return nil
}
