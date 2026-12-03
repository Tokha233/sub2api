-- Fine-grained account-pool capabilities for the vendor portal.
-- Keep this as a forward migration: 257 is already deployed and immutable.
ALTER TABLE vendor_self_service_policies
    ADD COLUMN IF NOT EXISTS can_view_account_stats BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_schedule_account_tests BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_duplicate_accounts BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_refresh_oauth_tokens BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_recover_account_state BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_reset_account_quota BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_set_account_privacy BOOLEAN NOT NULL DEFAULT TRUE,
    ADD COLUMN IF NOT EXISTS can_create_spark_shadows BOOLEAN NOT NULL DEFAULT TRUE;
