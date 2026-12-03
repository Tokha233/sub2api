-- Keep the shipped TLS profile aligned with the reference admin portal.
-- Preserve the existing row id so account and template bindings remain valid.
-- Only touch the shipped builtin row; administrator-created profiles remain intact.
UPDATE tls_fingerprint_profiles
SET is_default = FALSE
WHERE is_builtin = TRUE AND is_default = TRUE;

UPDATE tls_fingerprint_profiles
SET name = 'Node v24.x (Claude Code)',
    description = 'Built-in Node TLS fingerprint ported from sub2api (utls)',
    enable_grease = TRUE,
    cipher_suites = '[4865,4866,4867,49195,49199,49196,49200,52393,52392,49161,49171,49162,49172,156,157,47,53]'::jsonb,
    curves = '[29,23,24]'::jsonb,
    point_formats = '[0]'::jsonb,
    signature_algorithms = '[1027,2052,1025,1283,2053,1281,2054,1537,513]'::jsonb,
    alpn_protocols = '["http/1.1"]'::jsonb,
    supported_versions = '[772,771]'::jsonb,
    key_share_groups = '[29]'::jsonb,
    psk_modes = '[1]'::jsonb,
    extensions = '[2570,0,65037,23,65281,10,11,35,16,5,13,18,51,45,43,2570]'::jsonb,
    ja3 = '44f88fca027f27bab4bb08d4af15f23e',
    is_builtin = TRUE,
    is_default = NOT EXISTS (
        SELECT 1 FROM tls_fingerprint_profiles AS other
        WHERE other.is_default = TRUE
          AND other.id <> tls_fingerprint_profiles.id
    ),
    updated_at = NOW()
WHERE id = (SELECT MIN(id) FROM tls_fingerprint_profiles WHERE is_builtin = TRUE);
