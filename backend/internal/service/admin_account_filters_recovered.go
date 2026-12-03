package service

import "context"

func (s *adminServiceImpl) ListAllAccountsWithFilters(ctx context.Context, f AccountListFilters) ([]Account, error) {
	if f.GroupID > 0 {
		if err := s.ValidateAccountGroupBindings(ctx, []int64{f.GroupID}); err != nil {
			return nil, err
		}
	}
	if r, ok := s.accountRepo.(interface {
		ListAllWithAccountFilters(context.Context, AccountListFilters) ([]Account, error)
	}); ok {
		return r.ListAllWithAccountFilters(ctx, f)
	}
	return s.ListAccountsForSchedulerScoreFilter(ctx, f.Platform, f.Type, f.Status, f.Query, f.GroupID, f.PrivacyMode)
}
