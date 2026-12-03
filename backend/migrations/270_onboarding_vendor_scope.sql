-- Keep administrator onboarding rows global (vendor_id IS NULL) while
-- assigning every vendor-created onboarding resource to its owner.
ALTER TABLE onboarding_queue_items
    ADD COLUMN IF NOT EXISTS vendor_id BIGINT REFERENCES vendors(id) ON DELETE CASCADE;

ALTER TABLE onboarding_rules
    ADD COLUMN IF NOT EXISTS vendor_id BIGINT REFERENCES vendors(id) ON DELETE CASCADE;

ALTER TABLE onboarding_logs
    ADD COLUMN IF NOT EXISTS vendor_id BIGINT REFERENCES vendors(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_onboarding_queue_vendor
    ON onboarding_queue_items(vendor_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_onboarding_rules_vendor
    ON onboarding_rules(vendor_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_onboarding_logs_vendor
    ON onboarding_logs(vendor_id, created_at DESC);
