package service

import (
	"encoding/json"
	"strings"
	"time"
)

func pricingSnapshotPointer(value float64, includeZero bool) *float64 {
	if value == 0 && !includeZero {
		return nil
	}
	v := value
	return &v
}

func pricingSnapshotRates(p *ModelPricing) PricingSnapshotRates {
	if p == nil {
		return PricingSnapshotRates{}
	}
	rates := PricingSnapshotRates{
		Input:       pricingSnapshotPointer(p.InputPricePerToken, true),
		Output:      pricingSnapshotPointer(p.OutputPricePerToken, true),
		CacheRead:   pricingSnapshotPointer(p.CacheReadPricePerToken, false),
		ImageInput:  pricingSnapshotPointer(p.ImageInputPricePerToken, false),
		ImageOutput: pricingSnapshotPointer(p.ImageOutputPricePerToken, p.ImageOutputPriceExplicit),
	}
	five := p.CacheCreation5mPrice
	if five == 0 {
		five = p.CacheCreationPricePerToken
	}
	rates.CacheWrite5m = pricingSnapshotPointer(five, false)
	if p.SupportsCacheBreakdown {
		rates.CacheWrite1h = pricingSnapshotPointer(p.CacheCreation1hPrice, false)
	}
	return rates
}

func newPricingSnapshot(model, source string, standard, effective PricingSnapshotRates) *PricingSnapshot {
	snapshot := &PricingSnapshot{
		Version: 1, Source: source, Model: strings.TrimSpace(model),
		CapturedAt: time.Now().UTC(), Standard: standard, Effective: effective,
	}
	snapshot.InputPrice = standard.Input
	snapshot.OutputPrice = standard.Output
	snapshot.CacheWrite5mPrice = standard.CacheWrite5m
	snapshot.CacheWrite1hPrice = standard.CacheWrite1h
	snapshot.CacheReadPrice = standard.CacheRead
	return snapshot
}

func pricingSnapshotSource(s *BillingService, model string) string {
	if s != nil && s.pricingService != nil {
		item := s.pricingService.GetModelPricing(strings.ToLower(strings.TrimSpace(model)))
		if item != nil && !item.TokenPricingAbsent {
			return "litellm"
		}
	}
	return "fallback"
}

func (s *BillingService) GetOfficialPricingSnapshot(model string) (*PricingSnapshot, error) {
	if s == nil {
		return nil, ErrModelPricingUnavailable
	}
	p, err := s.GetModelPricing(model)
	if err != nil {
		return nil, err
	}
	rates := pricingSnapshotRates(p)
	return newPricingSnapshot(model, pricingSnapshotSource(s, model), rates, rates), nil
}

func MarshalPricingSnapshot(snapshot *PricingSnapshot) any {
	if snapshot == nil {
		return nil
	}
	raw, err := json.Marshal(snapshot)
	if err != nil {
		return nil
	}
	return string(raw)
}

func ParsePricingSnapshot(raw []byte) (*PricingSnapshot, error) {
	if len(raw) == 0 || strings.TrimSpace(string(raw)) == "" || strings.TrimSpace(string(raw)) == "null" {
		return nil, nil
	}
	var snapshot PricingSnapshot
	if err := json.Unmarshal(raw, &snapshot); err != nil {
		return nil, err
	}
	if snapshot.Version == 0 {
		snapshot.Version = 1
	}
	if snapshot.Model == "" {
		return nil, nil
	}
	snapshot.InputPrice = snapshot.Standard.Input
	snapshot.OutputPrice = snapshot.Standard.Output
	snapshot.CacheWrite5mPrice = snapshot.Standard.CacheWrite5m
	snapshot.CacheWrite1hPrice = snapshot.Standard.CacheWrite1h
	snapshot.CacheReadPrice = snapshot.Standard.CacheRead
	return &snapshot, nil
}

func multiplyPricingSnapshotRates(rates *PricingSnapshotRates, multiplier float64) {
	if rates == nil || multiplier == 1 {
		return
	}
	scale := func(value **float64) {
		if *value != nil {
			v := **value * multiplier
			*value = &v
		}
	}
	scale(&rates.Input)
	scale(&rates.Output)
	scale(&rates.CacheWrite5m)
	scale(&rates.CacheWrite1h)
	scale(&rates.CacheRead)
	scale(&rates.ImageInput)
	scale(&rates.ImageOutput)
}

func effectivePricingSnapshotRates(s *BillingService, pricing *ModelPricing, tokens UsageTokens, tier string, applyLongContext bool, multiplier float64) PricingSnapshotRates {
	if pricing == nil {
		return PricingSnapshotRates{}
	}
	p := *pricing
	tierMultiplier := 1.0
	if usePriorityServiceTierPricing(tier, &p) {
		if p.InputPricePerTokenPriority > 0 {
			p.InputPricePerToken = p.InputPricePerTokenPriority
		}
		if p.OutputPricePerTokenPriority > 0 {
			p.OutputPricePerToken = p.OutputPricePerTokenPriority
		}
		if p.CacheCreationPricePerTokenPriority > 0 {
			p.CacheCreationPricePerToken = p.CacheCreationPricePerTokenPriority
		}
		if p.CacheReadPricePerTokenPriority > 0 {
			p.CacheReadPricePerToken = p.CacheReadPricePerTokenPriority
		}
	} else {
		tierMultiplier = configuredServiceTierMultiplier(tier, &p)
	}
	rates := pricingSnapshotRates(&p)
	if applyLongContext && s != nil && s.shouldApplySessionLongContextPricing(tokens, &p) {
		inputMultiplier := longContextMultiplierOrOne(p.LongContextInputMultiplier)
		multiplyPricingSnapshotRates(&rates, 1)
		if rates.Input != nil {
			v := *rates.Input * inputMultiplier
			rates.Input = &v
		}
		if rates.CacheRead != nil {
			v := *rates.CacheRead * inputMultiplier
			rates.CacheRead = &v
		}
		if rates.CacheWrite5m != nil {
			v := *rates.CacheWrite5m * inputMultiplier
			rates.CacheWrite5m = &v
		}
		if rates.CacheWrite1h != nil {
			v := *rates.CacheWrite1h * inputMultiplier
			rates.CacheWrite1h = &v
		}
		if rates.Output != nil {
			v := *rates.Output * longContextMultiplierOrOne(p.LongContextOutputMultiplier)
			rates.Output = &v
		}
	}
	multiplyPricingSnapshotRates(&rates, tierMultiplier*multiplier)
	return rates
}

func (s *BillingService) attachPricingSnapshot(model, source string, p *ModelPricing, tokens UsageTokens, tier string, applyLongContext bool, multiplier float64, cost *CostBreakdown) {
	if cost == nil || s == nil {
		return
	}
	snapshot, err := s.GetOfficialPricingSnapshot(model)
	if err != nil || snapshot == nil {
		snapshot = newPricingSnapshot(model, strings.TrimSpace(source), PricingSnapshotRates{}, PricingSnapshotRates{})
	}
	snapshot.Effective = effectivePricingSnapshotRates(s, p, tokens, tier, applyLongContext, multiplier)
	if strings.TrimSpace(source) != "" {
		snapshot.Source = pricingSnapshotSource(s, model)
	}
	cost.PricingSnapshot = snapshot
}
