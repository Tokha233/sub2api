// Reconstructed from the deployed ELF. Parameter names are editorial.
// The SQL format strings and placeholder order were read from the binary.
package repository

import "fmt"

func usageLogZeroOutputTokenCondition(alias string) string {
	prefix := ""
	if alias != "" {
		prefix = alias + "."
	}
	return fmt.Sprintf(`(
        COALESCE(NULLIF(TRIM(%sbilling_mode), ''), 'token') = 'token'
        AND COALESCE(%soutput_tokens, 0) <= 0
        AND COALESCE(%simage_count, 0) <= 0
        AND COALESCE(%svideo_count, 0) <= 0
        AND COALESCE(%simage_input_tokens, 0) <= 0
        AND COALESCE(%simage_output_tokens, 0) <= 0
    )`, prefix, prefix, prefix, prefix, prefix, prefix)
}

func usageLogBillableCostExpression(column, alias string) string {
	qualifiedColumn := column
	if alias != "" {
		qualifiedColumn = alias + "." + column
	}
	return fmt.Sprintf("CASE WHEN NOT %s THEN COALESCE(%s, 0) ELSE 0 END",
		usageLogZeroOutputTokenCondition(alias), qualifiedColumn)
}

func usageLogAccountCostExpression(alias string) string {
	prefix := ""
	if alias != "" {
		prefix = alias + "."
	}
	amount := fmt.Sprintf("COALESCE(%saccount_stats_cost, %stotal_cost) * COALESCE(%saccount_rate_multiplier, 1)", prefix, prefix, prefix)
	return fmt.Sprintf("CASE WHEN NOT %s THEN COALESCE(%s, 0) ELSE 0 END",
		usageLogZeroOutputTokenCondition(alias), amount)
}

func usageLogActualCostIncludingZeroOutputExpression(alias string) string {
	prefix := ""
	if alias != "" {
		prefix = alias + "."
	}
	return fmt.Sprintf("COALESCE(%sactual_cost, 0)", prefix)
}

func usageLogInclusiveAccountCostExpression(alias string) string {
	prefix := ""
	if alias != "" {
		prefix = alias + "."
	}
	return fmt.Sprintf("COALESCE(%saccount_stats_cost, %stotal_cost) * COALESCE(%saccount_rate_multiplier, 1)", prefix, prefix, prefix)
}
