package repository

import (
	"context"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
)

func (r *vendorRepository) GetVendorUsageDetails(ctx context.Context, vendorID int64, start, end time.Time) (*model.VendorUsageDetails, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	details := &model.VendorUsageDetails{Days: []*model.VendorUsageDay{}, Accounts: []*model.VendorUsageAccount{}}
	rows, err := r.db.QueryContext(ctx, `WITH visible_vendor_accounts AS (
		SELECT DISTINCT vab.account_id
		FROM vendor_account_bindings vab
		JOIN accounts a ON a.id = vab.account_id AND a.deleted_at IS NULL
		WHERE vab.vendor_id=$1
	)
	SELECT to_char(ul.created_at, 'YYYY-MM-DD') AS day,
		COUNT(*) AS requests,
		COALESCE(SUM(ul.input_tokens),0),
		COALESCE(SUM(ul.output_tokens),0),
		COALESCE(SUM(ul.cache_creation_tokens),0),
		COALESCE(SUM(ul.cache_read_tokens),0),
		COALESCE(SUM(ul.input_tokens + ul.output_tokens + ul.cache_creation_tokens + ul.cache_read_tokens),0),
		COALESCE(SUM(`+usageLogBillableCostExpression("total_cost", "ul")+`),0),
		COALESCE(SUM(COALESCE(ul.total_cost, 0)),0),
		COALESCE(SUM(`+usageLogBillableCostExpression("actual_cost", "ul")+`),0),
		COALESCE(SUM(COALESCE(ul.actual_cost, 0)),0),
		COALESCE(SUM(`+usageLogAccountCostExpression("ul")+`),0),
		COALESCE(SUM(`+usageLogInclusiveAccountCostExpression("ul")+`),0)
	FROM usage_logs ul
	JOIN visible_vendor_accounts vva ON vva.account_id=ul.account_id
	WHERE ul.created_at >= $2 AND ul.created_at < $3
	  AND TRUE
	GROUP BY 1 ORDER BY 1 ASC`, vendorID, start, end)
	if err != nil {
		return nil, err
	}
	for rows.Next() {
		day := new(model.VendorUsageDay)
		if err := rows.Scan(&day.Day, &day.Requests, &day.InputTokens, &day.OutputTokens, &day.CacheCreationTokens,
			&day.CacheReadTokens, &day.Tokens, &day.Cost, &day.CostIncludingZeroOutput, &day.ActualCost,
			&day.ActualCostIncludingZeroOutput, &day.AccountCost, &day.AccountCostIncludingZeroOutput); err != nil {
			rows.Close()
			return nil, err
		}
		details.Days = append(details.Days, day)
	}
	if err := rows.Err(); err != nil {
		rows.Close()
		return nil, err
	}
	if err := rows.Close(); err != nil {
		return nil, err
	}
	rows, err = r.db.QueryContext(ctx, `WITH visible_vendor_accounts AS (
		SELECT DISTINCT vab.account_id
		FROM vendor_account_bindings vab
		JOIN accounts va ON va.id = vab.account_id AND va.deleted_at IS NULL
		WHERE vab.vendor_id=$1
	)
	SELECT a.id, COALESCE(a.name,''), COUNT(ul.id),
		COALESCE(SUM(ul.input_tokens + ul.output_tokens + ul.cache_creation_tokens + ul.cache_read_tokens),0),
		COALESCE(SUM(`+usageLogBillableCostExpression("total_cost", "ul")+`),0),
		COALESCE(SUM(COALESCE(ul.total_cost, 0)),0),
		COALESCE(SUM(`+usageLogBillableCostExpression("actual_cost", "ul")+`),0),
		COALESCE(SUM(COALESCE(ul.actual_cost, 0)),0),
		COALESCE(SUM(`+usageLogAccountCostExpression("ul")+`),0),
		COALESCE(SUM(`+usageLogInclusiveAccountCostExpression("ul")+`),0)
	FROM visible_vendor_accounts vva
	JOIN accounts a ON a.id=vva.account_id AND a.deleted_at IS NULL
	LEFT JOIN usage_logs ul ON ul.account_id=a.id AND ul.created_at >= $2 AND ul.created_at < $3
		AND TRUE
	GROUP BY a.id,a.name
		ORDER BY COALESCE(SUM(`+usageLogAccountCostExpression("ul")+`),0) DESC,a.id ASC`, vendorID, start, end)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	for rows.Next() {
		account := new(model.VendorUsageAccount)
		if err := rows.Scan(&account.AccountID, &account.Name, &account.Requests, &account.Tokens, &account.Cost,
			&account.CostIncludingZeroOutput, &account.ActualCost, &account.ActualCostIncludingZeroOutput,
			&account.AccountCost, &account.AccountCostIncludingZeroOutput); err != nil {
			return nil, err
		}
		details.Accounts = append(details.Accounts, account)
	}
	return details, rows.Err()
}
