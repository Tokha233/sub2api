-- Expansion prompt injection must be opt-in. Existing installations may have
-- persisted the historical default (`true`), so normalize the runtime switch
-- as part of the upgrade instead of relying only on the new code default.
INSERT INTO settings (key, value, updated_at)
VALUES ('enable_claude_oauth_system_prompt_injection', 'false', NOW())
ON CONFLICT (key) DO UPDATE
SET value = 'false', updated_at = NOW();

-- A default account policy may retain unrelated compatibility settings, but
-- it must not enable tool or system-block prompt overrides implicitly.
UPDATE policy_templates
SET account_options = COALESCE(account_options, '{}'::jsonb)
        || jsonb_build_object(
            'promptOverride',
            CASE
                WHEN jsonb_typeof(COALESCE(account_options, '{}'::jsonb) -> 'promptOverride') = 'object'
                    THEN COALESCE(account_options, '{}'::jsonb) -> 'promptOverride'
                ELSE '{}'::jsonb
            END
            || jsonb_build_object(
                'tools', FALSE,
                'systemBlocks', FALSE
            )
        ),
    updated_at = NOW()
WHERE is_default = TRUE;
