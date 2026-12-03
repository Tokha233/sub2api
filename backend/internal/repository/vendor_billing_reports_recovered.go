package repository

import (
	"context"
	"github.com/Wei-Shaw/sub2api/internal/model"
	"github.com/Wei-Shaw/sub2api/internal/service"
	"time"
)

func (r *vendorRepository) GetVendorUsage(ctx context.Context, vendorID int64, start, end time.Time) (*model.VendorUsageAggregate, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	result := new(model.VendorUsageAggregate)
	err := r.db.QueryRowContext(ctx, `
		SELECT
			COALESCE(SUM(`+usageLogAccountCostExpression("ul")+`), 0) AS total_cost,
			COALESCE(SUM(`+usageLogInclusiveAccountCostExpression("ul")+`), 0) AS total_cost_including_zero_output,
			COUNT(DISTINCT a.id) AS account_count
		FROM (
			SELECT DISTINCT vendor_id, account_id
			FROM vendor_account_bindings
			WHERE vendor_id = $1
		) vab
		JOIN accounts a ON a.id = vab.account_id AND a.deleted_at IS NULL
		LEFT JOIN usage_logs ul ON ul.account_id = a.id
			AND ul.created_at >= $2
			AND ul.created_at < $3
			AND `+`TRUE`+`
	`, vendorID, start, end).Scan(&result.TotalCost, &result.TotalCostIncludingZeroOutput, &result.AccountCount)
	if err != nil {
		return nil, err
	}
	return result, nil
}

func (r *vendorRepository) GetVendorUsageModelStats(ctx context.Context, vendorID int64, start, end time.Time) ([]*model.VendorUsageModel, error) {
	if vendorID <= 0 {
		return nil, service.ErrVendorScopeRequired
	}
	rows, err := r.db.QueryContext(ctx, `WITH visible_vendor_accounts AS (
		SELECT DISTINCT vab.account_id
		FROM vendor_account_bindings vab
		JOIN accounts a ON a.id = vab.account_id AND a.deleted_at IS NULL
		WHERE vab.vendor_id = $1
	)
	SELECT COALESCE(NULLIF(ul.model, ''), 'unknown') AS model,
		COUNT(*) AS requests,
		COALESCE(SUM(ul.input_tokens), 0),
		COALESCE(SUM(ul.output_tokens), 0),
		COALESCE(SUM(ul.cache_creation_tokens), 0),
		COALESCE(SUM(ul.cache_read_tokens), 0),
		COALESCE(SUM(ul.input_tokens + ul.output_tokens + ul.cache_creation_tokens + ul.cache_read_tokens), 0),
		COALESCE(SUM(`+usageLogBillableCostExpression("total_cost", "ul")+`), 0),
		COALESCE(SUM(`+usageLogBillableCostExpression("actual_cost", "ul")+`), 0),
		COALESCE(SUM(COALESCE(ul.total_cost, 0)), 0),
		COALESCE(SUM(COALESCE(ul.actual_cost, 0)), 0),
		COALESCE(SUM(`+usageLogAccountCostExpression("ul")+`),0),
		COALESCE(SUM(`+usageLogInclusiveAccountCostExpression("ul")+`),0)
	FROM usage_logs ul
	JOIN visible_vendor_accounts vva ON vva.account_id = ul.account_id
	WHERE ul.created_at >= $2 AND ul.created_at < $3
	  AND `+`TRUE`+`
	GROUP BY 1
	ORDER BY COALESCE(SUM(`+usageLogAccountCostExpression("ul")+`), 0) DESC, 1 ASC`, vendorID, start, end)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	result := make([]*model.VendorUsageModel, 0)
	for rows.Next() {
		item := new(model.VendorUsageModel)
		if err := rows.Scan(&item.Model, &item.Requests, &item.InputTokens, &item.OutputTokens, &item.CacheCreationTokens, &item.CacheReadTokens, &item.TotalTokens, &item.Cost, &item.ActualCost, &item.CostIncludingZeroOutput, &item.ActualCostIncludingZeroOutput, &item.AccountCost, &item.AccountCostIncludingZeroOutput); err != nil {
			return nil, err
		}
		result = append(result, item)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	return result, nil
}
