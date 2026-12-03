package service

import "strings"

func (s *BillingService) GetModelContextLimit(modelName string) (int, bool) {
	if s == nil {
		return 0, false
	}
	model := strings.ToLower(strings.TrimSpace(modelName))
	if model == "" {
		return 0, false
	}
	if s.pricingService != nil {
		if pricing := s.pricingService.GetModelPricing(model); pricing != nil && pricing.MaxInputTokens > 0 {
			return pricing.MaxInputTokens, true
		}
	}
	if pricing, ok := s.fallbackPrices[model]; ok && pricing != nil && pricing.MaxInputTokens > 0 {
		return pricing.MaxInputTokens, true
	}
	if pricing := s.getFallbackPricing(model); pricing != nil && pricing.MaxInputTokens > 0 {
		return pricing.MaxInputTokens, true
	}
	return 0, false
}
