package service

import (
	"context"
	"errors"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/pagination"
)

type AccountDirectoryDetails struct {
	*AccountListMetadata
	CreatedBy                    *int64   `json:"created_by,omitempty"`
	TotalCost                    *float64 `json:"total_cost,omitempty"`
	TotalCostIncludingZeroOutput *float64 `json:"total_cost_including_zero_output,omitempty"`
}

type AccountDirectoryReader interface {
	AccountDirectoryDetails(context.Context, []int64, time.Time) map[int64]*AccountDirectoryDetails
}

func (s *adminServiceImpl) AccountDirectoryDetails(ctx context.Context, ids []int64, now time.Time) map[int64]*AccountDirectoryDetails {
	if reader, ok := s.accountRepo.(AccountDirectoryReader); ok {
		return reader.AccountDirectoryDetails(ctx, ids, now)
	}
	return nil
}

func (s *adminServiceImpl) ListAccountsWithFilters(ctx context.Context, page, pageSize int, f AccountListFilters) ([]Account, int64, error) {
	if f.GroupID > 0 {
		if err := s.ValidateAccountGroupBindings(ctx, []int64{f.GroupID}); err != nil {
			return nil, 0, err
		}
	}
	repo, ok := s.accountRepo.(interface {
		PageWithAccountFilters(context.Context, pagination.PaginationParams, AccountListFilters) ([]Account, *pagination.PaginationResult, error)
	})
	if !ok {
		return nil, 0, errors.New("account directory unavailable")
	}
	params := pagination.PaginationParams{Page: page, PageSize: pageSize, SortBy: f.SortBy, SortOrder: f.SortOrder}
	accounts, result, err := repo.PageWithAccountFilters(ctx, params, f)
	if err != nil {
		return nil, 0, err
	}
	return accounts, result.Total, nil
}
